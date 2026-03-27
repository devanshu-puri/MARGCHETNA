"""
Synapse Nexus AI — FastAPI Backend with ONNX Trajectory Inference
==================================================================
Run:
    pip install fastapi uvicorn onnxruntime numpy
    python -m uvicorn main:app --reload --port 8000

Model:
    Place trained ONNX file at: model/trajectory_model.onnx
    Export from PyTorch:
        dummy = torch.zeros(1, 8, 4)
        torch.onnx.export(model, dummy, "model/trajectory_model.onnx",
            input_names=["input"], output_names=["output"],
            dynamic_axes={"input": {0: "batch"}, "output": {0: "batch"}})
"""

import os
import random
import math
import time
import logging
import numpy as np
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

logging.basicConfig(level=logging.INFO, format="%(levelname)s  %(message)s")
log = logging.getLogger("nexus")

# ── ONNX Session — loaded ONCE at startup ─────────────────────────────────────
ONNX_MODEL_PATH = os.path.join(os.path.dirname(__file__), "model", "trajectory_model.onnx")

ort_session  = None
ort_input_name = None

def _load_onnx():
    global ort_session, ort_input_name
    try:
        import onnxruntime as ort
        ort_session    = ort.InferenceSession(ONNX_MODEL_PATH,
                             providers=["CPUExecutionProvider"])
        ort_input_name = ort_session.get_inputs()[0].name
        log.info(f"✓ ONNX model loaded: {ONNX_MODEL_PATH}")
        log.info(f"  Input  : {ort_session.get_inputs()[0].shape}")
        log.info(f"  Output : {ort_session.get_outputs()[0].shape}")
    except FileNotFoundError:
        log.warning(f"ONNX model not found at {ONNX_MODEL_PATH}. "
                    "Falling back to linear prediction.")
    except ImportError:
        log.warning("onnxruntime not installed. Run: pip install onnxruntime")
    except Exception as e:
        log.warning(f"ONNX load failed: {e}. Using linear fallback.")

_load_onnx()

# ── App setup ─────────────────────────────────────────────────────────────────
app = FastAPI(title="Synapse Nexus AI", version="2.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Constants ─────────────────────────────────────────────────────────────────
BASE_LAT = 12.9716
BASE_LON = 77.5946

HISTORY_STEPS    = 8     # model expects 8 past steps
FUTURE_STEPS     = 12    # model outputs 12 future points
COLLISION_THRESH = 0.0006  # ~66 m in lat/lon units

AGENT_SEEDS = [
    {"id": "ped_0", "x": BASE_LAT + 0.0000, "y": BASE_LON + 0.0000, "vx":  0.0003, "vy":  0.0002},
    {"id": "ped_1", "x": BASE_LAT + 0.0002, "y": BASE_LON + 0.0003, "vx": -0.0002, "vy":  0.0004},
    {"id": "ped_2", "x": BASE_LAT + 0.0005, "y": BASE_LON - 0.0002, "vx":  0.0001, "vy": -0.0003},
    {"id": "ped_3", "x": BASE_LAT - 0.0003, "y": BASE_LON + 0.0005, "vx":  0.0004, "vy":  0.0001},
    {"id": "ped_4", "x": BASE_LAT + 0.0004, "y": BASE_LON + 0.0001, "vx": -0.0001, "vy": -0.0002},
]


# ── Helper functions ──────────────────────────────────────────────────────────

def jitter(val: float, scale: float = 0.00005) -> float:
    return val + random.gauss(0, scale)


def build_history(seed: dict, steps: int = HISTORY_STEPS) -> list[dict]:
    """
    Simulate `steps` past timesteps by walking backward from the seed position.
    Returns chronological list of {x, y, vx, vy}.
    """
    x, y, vx, vy = seed["x"], seed["y"], seed["vx"], seed["vy"]
    timeline = []
    for t in range(steps):
        timeline.append({
            "x":  round(jitter(x - vx * t), 6),
            "y":  round(jitter(y - vy * t), 6),
            "vx": round(vx + random.gauss(0, 0.00002), 6),
            "vy": round(vy + random.gauss(0, 0.00002), 6),
        })
    return list(reversed(timeline))


def history_to_numpy(history: list[dict]) -> np.ndarray:
    """
    Convert history list → numpy array of shape (1, 8, 7).
    Pads with zeros if history is shorter than HISTORY_STEPS.

    Each row: [x, y, vx, vy, social_dx, social_dy, social_count]
    """
    rows = []
    for pt in history:
        # Provide fallback dummy 0.0s if social context isn't passed via API
        rows.append([
            pt["x"], pt["y"], pt["vx"], pt["vy"],
            pt.get("social_dx", 0.0), 
            pt.get("social_dy", 0.0), 
            float(pt.get("social_count", 0.0))
        ])

    # Pad or trim to exactly HISTORY_STEPS
    if len(rows) < HISTORY_STEPS:
        padding = [[0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0]] * (HISTORY_STEPS - len(rows))
        rows = padding + rows
    else:
        rows = rows[-HISTORY_STEPS:]

    arr = np.array(rows, dtype=np.float32)   # (8, 7)
    return arr[np.newaxis, ...]               # (1, 8, 7) — batch dim


def predict_linear(history: list[dict], steps: int = FUTURE_STEPS) -> list[dict]:
    """
    Fallback: linear extrapolation from last known state.
    next_x = x + vx * t
    """
    last = history[-1]
    x, y, vx, vy = last["x"], last["y"], last["vx"], last["vy"]
    return [
        {
            "x": round(x + vx * (t + 1) + random.gauss(0, 0.00003), 6),
            "y": round(y + vy * (t + 1) + random.gauss(0, 0.00003), 6),
        }
        for t in range(steps)
    ]


def predict_onnx(history: list[dict]) -> list[dict]:
    """
    Run ONNX inference on agent history.
    Returns list of 12 {x, y} predicted positions.
    Raises RuntimeError if session unavailable.
    """
    if ort_session is None:
        raise RuntimeError("ONNX session not available")

    inp  = history_to_numpy(history)            # (1, 8, 4)
    out  = ort_session.run(None, {ort_input_name: inp})  # list of arrays
    pred = out[0]                               # (1, 12, 2)
    pred = pred[0]                             # (12, 2) — remove batch dim

    # Re-anchor predictions: LSTM output is likely normalised offsets,
    # so we add the last known absolute position back.
    last_x, last_y = history[-1]["x"], history[-1]["y"]

    # Check if predictions look like absolute coords or offsets
    # If values are very small (< 1.0) they're likely offsets from training normalisation
    if abs(pred[0, 0]) < 1.0 and abs(pred[0, 1]) < 1.0:
        return [
            {"x": round(float(last_x + pred[i, 0]), 6),
             "y": round(float(last_y + pred[i, 1]), 6)}
            for i in range(pred.shape[0])
        ]
    else:
        return [
            {"x": round(float(pred[i, 0]), 6),
             "y": round(float(pred[i, 1]), 6)}
            for i in range(pred.shape[0])
        ]


def run_prediction(history: list[dict]) -> tuple[list[dict], str]:
    """
    Try ONNX first, fall back to linear on any error.
    Returns (predicted_path, method_used).
    """
    try:
        path = predict_onnx(history)
        return path, "onnx"
    except Exception as e:
        log.debug(f"ONNX inference skipped ({e}), using linear fallback")
        return predict_linear(history), "linear"


def euclidean(a: dict, b: dict) -> float:
    return math.sqrt((a["x"] - b["x"]) ** 2 + (a["y"] - b["y"]) ** 2)


def generate_multimodal(base_path: list[dict]) -> tuple[list[list[dict]], list[float]]:
    """
    Simulates K=3 multi-modal predictions from a single path.
    Path 1: Original base path.
    Path 2: Added Gaussian noise.
    Path 3: Added directional bias.
    """
    path1 = base_path
    
    path2 = []
    for pt in base_path:
        path2.append({
            "x": round(pt["x"] + random.gauss(0, 0.0001), 6),
            "y": round(pt["y"] + random.gauss(0, 0.0001), 6),
        })
        
    path3 = []
    for i, pt in enumerate(base_path):
        drift_x = i * 0.00005
        drift_y = i * -0.00002
        path3.append({
            "x": round(pt["x"] + drift_x, 6),
            "y": round(pt["y"] + drift_y, 6),
        })

    return [path1, path2, path3], [0.5, 0.3, 0.2]


def evaluate_risk(all_agents_mm: list[list[list[dict]]]) -> tuple[list[float], list[bool]]:
    """
    Social awareness and risk computation.
    Evaluates TTC and generates risk_scores based on proximity.
    """
    n = len(all_agents_mm)
    risk_scores = [0.0] * n
    collision_risks = [False] * n

    for i in range(n):
        min_dist = float('inf')
        ttc = float('inf')
        agents_nearby = 0

        path_i = all_agents_mm[i][0]  # primary path
        
        for j in range(n):
            if i == j: continue
            path_j = all_agents_mm[j][0]
            
            for t in range(min(len(path_i), len(path_j))):
                dist = euclidean(path_i[t], path_j[t])
                if t == 0 and dist < 0.002:  # ~200m
                    agents_nearby += 1
                
                if dist < min_dist:
                    min_dist = dist
                    
                if dist < COLLISION_THRESH:
                    if t < ttc:
                        ttc = t
        
        # Risk scoring heuristic
        score = 0.0
        if min_dist < COLLISION_THRESH * 2:
            score += 0.3
        if ttc < 5:
            score += 0.5
        elif ttc < 10:
            score += 0.2
        score += min(0.2, agents_nearby * 0.05)
        
        score = round(min(1.0, score), 2)
        risk_scores[i] = score
        collision_risks[i] = score > 0.6

    return risk_scores, collision_risks


def compute_ade_fde(futures: list[list[dict]], history: list[list[dict]]) -> tuple[float, float]:
    """
    Approximate ADE/FDE using velocity-projected ground truth vs prediction.
    Used only for display; replace with real GT errors when available.
    """
    errors = []
    for future, hist in zip(futures, history):
        last = hist[-1]
        for t, pt in enumerate(future):
            gt_x = last["x"] + last["vx"] * (t + 1)
            gt_y = last["y"] + last["vy"] * (t + 1)
            errors.append(math.sqrt((pt["x"] - gt_x) ** 2 + (pt["y"] - gt_y) ** 2))
    ade = sum(errors) / len(errors) if errors else 0.0
    fde = errors[-1] if errors else 0.0
    return round(ade, 3), round(fde, 3)


# ── Routes ────────────────────────────────────────────────────────────────────

@app.get("/")
def root():
    return {
        "status":     "online",
        "service":    "Synapse Nexus AI",
        "version":    "2.0",
        "model":      "onnx" if ort_session else "linear-fallback",
        "timestamp":  int(time.time()),
    }


@app.get("/agents")
def get_agents():
    """
    Main trajectory endpoint — polled every 1 second by the React dashboard.

    Pipeline:
        1. Generate/receive agent histories (8 steps each)
        2. Run ONNX inference → 12 future positions per agent
        3. Fallback to linear if ONNX unavailable
        4. Detect collisions by pairwise distance
        5. Return in frontend-compatible format
    """
    seeds   = random.sample(AGENT_SEEDS, k=random.randint(3, 5))
    histories = [build_history(s, steps=HISTORY_STEPS) for s in seeds]

    # Run inference per agent
    mm_futures = []
    mm_probs = []
    methods  = []
    for hist in histories:
        path, method = run_prediction(hist)
        paths, probs = generate_multimodal(path)
        mm_futures.append(paths)
        mm_probs.append(probs)
        methods.append(method)

    risk_scores, collision_risks = evaluate_risk(mm_futures)
    primary_futures = [p[0] for p in mm_futures]
    ade, fde        = compute_ade_fde(primary_futures, histories)

    # Log inference method once per batch
    method_summary = set(methods)
    log.debug(f"Inference: {method_summary}  agents={len(seeds)}")

    agents = []
    for seed, history, mm_paths, probs, risk, is_risk in zip(seeds, histories, mm_futures, mm_probs, risk_scores, collision_risks):
        agents.append({
            "id":             seed["id"],
            "agent_type":     "pedestrian",
            "history":        history,
            "predictions":    mm_paths,
            "probs":          probs,
            "confidence":     round(max(probs), 2),
            "risk_score":     risk,
            "collision_risk": is_risk,
        })

    return {
        "agents": agents,
        "ade":    ade,
        "fde":    fde,
        "model":  "onnx" if "onnx" in method_summary else "linear",
        "ts":     int(time.time() * 1000),
    }


@app.get("/vehicles")
def get_vehicles():
    return {
        "vehicles": [
            {
                "id":      "VH-01",
                "lat":     BASE_LAT + round(random.gauss(0, 0.0002), 6),
                "lon":     BASE_LON + round(random.gauss(0, 0.0002), 6),
                "speed":   round(random.uniform(20, 60), 1),
                "heading": random.randint(0, 359),
            }
        ]
    }


@app.get("/alerts")
def get_alerts():
    """Derives alerts from current /agents prediction state."""
    resp   = get_agents()
    alerts = []
    for agent in resp["agents"]:
        if agent["collision_risk"]:
            pt = agent["predictions"][0][0]
            alerts.append({
                "id":         f"alert_{agent['id']}_{int(time.time())}",
                "type":       "COLLISION_RISK",
                "severity":   "high",
                "agent_id":   agent["id"],
                "ttc":        round(random.uniform(1.5, 4.0), 1),
                "confidence": round(random.uniform(0.80, 0.99), 2),
                "lat":        pt["x"],
                "lon":        pt["y"],
                "message":    f"{agent['id']} predicted to cross vehicle path soon",
                "timestamp":  int(time.time() * 1000),
            })
    return {"alerts": alerts}


@app.post("/predict")
def predict(payload: dict):
    """
    Direct inference endpoint for Colab / external use.
    Accepts: { "agents": [{ "history": [{x,y,vx,vy}, ...] }] }
    Returns: same /agents format
    """
    incoming = payload.get("agents", [])
    if not incoming:
        return get_agents()  # fallback to generated agents

    histories = []
    agent_ids = []
    for agent in incoming:
        hist = agent.get("history", [])
        histories.append(hist if hist else [{"x": BASE_LAT, "y": BASE_LON, "vx": 0, "vy": 0}])
        agent_ids.append(agent.get("id", f"agent_{len(histories)}"))

    mm_futures = []
    mm_probs = []
    for h in histories:
        path = run_prediction(h)[0]
        paths, probs = generate_multimodal(path)
        mm_futures.append(paths)
        mm_probs.append(probs)

    risk_scores, collision_risks = evaluate_risk(mm_futures)
    primary_futures = [p[0] for p in mm_futures]
    ade, fde        = compute_ade_fde(primary_futures, histories)

    agents = [
        {
            "id":             aid,
            "agent_type":     "pedestrian",
            "history":        hist,
            "predictions":    paths,
            "probs":          probs,
            "confidence":     round(max(probs), 2),
            "risk_score":     risk,
            "collision_risk": is_risk,
        }
        for aid, hist, paths, probs, risk, is_risk in zip(agent_ids, histories, mm_futures, mm_probs, risk_scores, collision_risks)
    ]

    return {
        "agents": agents,
        "ade":    ade,
        "fde":    fde,
        "model":  "onnx" if ort_session else "linear",
        "ts":     int(time.time() * 1000),
    }


@app.post("/risk")
def risk(payload: dict):
    return {"risk_level": "high", "ttc": round(random.uniform(1.5, 4.0), 1), "confidence": 0.87}


@app.get("/signal-heatmap")
def signal_heatmap():
    return {"grid": [], "resolution": 0.001}


@app.get("/health")
def health():
    return {
        "status":    "ok",
        "onnx":      ort_session is not None,
        "model_path": ONNX_MODEL_PATH,
    }


# ── Entry point ───────────────────────────────────────────────────────────────
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
