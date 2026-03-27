"""
train.py — Production Trajectory Prediction Training
=====================================================
Upgraded Social-Aware LSTM Training using NuScenes API
"""

import os
import sys
import math
import torch
import torch.nn as nn
from torch.utils.data import Dataset, DataLoader
from nuscenes.nuscenes import NuScenes

# Add root to python path to import model
sys.path.insert(0, os.path.dirname(__file__))
from model import TrajectoryModel

# ── Config ─────────────────────────────────────────────────────────────────
DATASET_PATH    = './v1.0.minii'
VERSION         = 'v1.0-mini'
MODEL_SAVE_DIR  = './model'
MODEL_SAVE_PATH = os.path.join(MODEL_SAVE_DIR, 'trajectory_model.pth')
ONNX_SAVE_PATH  = os.path.join(MODEL_SAVE_DIR, 'trajectory_model.onnx')

PAST_STEPS     = 8
FUTURE_STEPS   = 12
BATCH_SIZE     = 32
EPOCHS         = 10
LEARNING_RATE  = 1e-3
SOCIAL_RADIUS  = 3.0  # metres
MIN_TRACK_LEN  = 20   # valid instances must have at least 20 timesteps

TARGET_CATEGORIES = {
    'human.pedestrian.adult', 'human.pedestrian.child',
    'human.pedestrian.construction_worker', 'human.pedestrian.personal_mobility',
    'human.pedestrian.police_officer', 'vehicle.bicycle'
}


def load_nuscenes_data():
    """Extract and build tracks using official NuScenes API."""
    print(f"[data] Initialising NuScenes API at {DATASET_PATH}...")
    nusc = NuScenes(version=VERSION, dataroot=DATASET_PATH, verbose=True)

    tracks = {}  # instance_token -> list of dicts: {ts, x, y, token}

    print("[data] Parsing samples and building token tracks...")
    for sample in nusc.sample:
        timestamp = sample['timestamp']
        for ann_token in sample['anns']:
            ann = nusc.get('sample_annotation', ann_token)
            
            # Use dot notation logic for partial / broad matching if needed
            cat = ann['category_name']
            if cat not in TARGET_CATEGORIES:
                continue
                
            inst_token = ann['instance_token']
            x, y = ann['translation'][0], ann['translation'][1]
            
            if inst_token not in tracks:
                tracks[inst_token] = []
            tracks[inst_token].append({
                "ts": timestamp,
                "x": x,
                "y": y,
                "token": ann_token
            })

    # Sort each track by literal timestamp and filter out small sequences
    filtered_tracks = {}
    for tok, timeline in tracks.items():
        timeline.sort(key=lambda item: item["ts"])
        if len(timeline) >= MIN_TRACK_LEN:
            filtered_tracks[tok] = timeline

    print(f"[data] Extracted {len(filtered_tracks)} valid social agents "
          f"(min track len: {MIN_TRACK_LEN}).")
    return filtered_tracks


def build_sequences(tracks):
    """
    Sliding window data generator (past=8, future=12).
    Generates [x, y, vx, vy, social_dx, social_dy, social_count]
    """
    inputs, targets = [], []
    window = PAST_STEPS + FUTURE_STEPS
    
    # Pre-build a massive temporal lookup table of ALL agents to quickly find neighbors
    # ts -> list of (x,y)
    ts_lookup = {}
    for inst_tok, timeline in tracks.items():
        for pt in timeline:
            if pt["ts"] not in ts_lookup:
                ts_lookup[pt["ts"]] = []
            ts_lookup[pt["ts"]].append((pt["x"], pt["y"], inst_tok))
            
    # For every valid tracking agent
    for inst_tok, timeline in tracks.items():
        # Slide sequence window
        for start_idx in range(len(timeline) - window + 1):
            seq = timeline[start_idx: start_idx + window]
            
            inp_seq = []
            # Calculate Past Steps + Features
            for i in range(PAST_STEPS):
                curr = seq[i]
                
                # Velocity
                if i == 0:
                    vx, vy = 0.0, 0.0
                else:
                    prev = seq[i-1]
                    # Simple finite difference; assume dt roughly constant
                    vx = curr["x"] - prev["x"]
                    vy = curr["y"] - prev["y"]
                
                # Social Context (Neighbors)
                neighbors = ts_lookup.get(curr["ts"], [])
                dx_sum, dy_sum, count = 0.0, 0.0, 0
                
                for nx, ny, n_tok in neighbors:
                    if n_tok == inst_tok: 
                        continue # ego
                    dist = math.sqrt((nx - curr["x"])**2 + (ny - curr["y"])**2)
                    if dist <= SOCIAL_RADIUS:
                        dx_sum += (nx - curr["x"])
                        dy_sum += (ny - curr["y"])
                        count += 1
                        
                soc_dx = dx_sum / count if count > 0 else 0.0
                soc_dy = dy_sum / count if count > 0 else 0.0
                
                inp_seq.append([curr["x"], curr["y"], vx, vy, soc_dx, soc_dy, count])

            # Future targets (x, y)
            tgt_seq = [[seq[PAST_STEPS + j]["x"], seq[PAST_STEPS + j]["y"]] for j in range(FUTURE_STEPS)]
            
            inputs.append(inp_seq)
            targets.append(tgt_seq)

    print(f"[data] Sequence Generation Complete. Total sequences: {len(inputs)}")
    return inputs, targets


class SocialTrajectoryDataset(Dataset):
    def __init__(self, X, Y):
        self.X = torch.tensor(X, dtype=torch.float32)
        self.Y = torch.tensor(Y, dtype=torch.float32)

    def __len__(self):
        return len(self.X)

    def __getitem__(self, idx):
        return self.X[idx], self.Y[idx]


def compute_metrics(pred, target):
    """ ADE and FDE computations inside the epoch """
    # pred: (B, 12, 2), target: (B, 12, 2)
    diff = pred - target
    dist = torch.norm(diff, dim=2)  # (B, 12)
    
    ade = dist.mean().item()
    fde = dist[:, -1].mean().item()   # last timestep
    return ade, fde


def train_model(model, loader, device):
    optimizer = torch.optim.Adam(model.parameters(), lr=LEARNING_RATE)
    criterion = nn.MSELoss()
    model.to(device)

    print(f"\n[train] Commencing Training | Device: {device} | Batches/Epoch: {len(loader)}")
    print("-" * 60)

    for epoch in range(1, EPOCHS + 1):
        model.train()
        epoch_loss = 0.0
        epoch_ade, epoch_fde = 0.0, 0.0

        for X_batch, Y_batch in loader:
            X_batch, Y_batch = X_batch.to(device), Y_batch.to(device)

            optimizer.zero_grad()
            preds = model(X_batch)
            loss = criterion(preds, Y_batch)
            loss.backward()
            optimizer.step()

            epoch_loss += loss.item()
            ade, fde = compute_metrics(preds, Y_batch)
            epoch_ade += ade
            epoch_fde += fde

        avg_loss = epoch_loss / len(loader)
        avg_ade  = epoch_ade / len(loader)
        avg_fde  = epoch_fde / len(loader)

        print(f"  Epoch [{epoch:02d}/{EPOCHS}]  |  Loss (MSE): {avg_loss:.4f}  |  ADE: {avg_ade:.3f}m  |  FDE: {avg_fde:.3f}m")

    return model


def main():
    print("=" * 60)
    print("  Synapse Nexus AI — Social Trajectory Prediction Pipeline  ")
    print("=" * 60)

    # 1. Pipeline Load + Track Association
    try:
        tracks = load_nuscenes_data()
    except Exception as e:
        print(f"\n[ERROR] NuScenes loading failed. Is the API installed? Dataset present? Error: {e}")
        sys.exit(1)
        
    if not tracks:
        print("[WARN] No valid tracks extracted. Aborting.")
        sys.exit(1)

    # 2. Sequence Generation Layer
    inputs, targets = build_sequences(tracks)
    if len(inputs) == 0:
        print("[WARN] No complete sequences formed. Check MIN_TRACK_LEN constraints.")
        sys.exit(1)

    dataset = SocialTrajectoryDataset(inputs, targets)
    loader = DataLoader(dataset, batch_size=BATCH_SIZE, shuffle=True, drop_last=True)

    # 3. Model Init
    device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
    model = TrajectoryModel()
    
    # 4. Train execution
    model = train_model(model, loader, device)

    # 5. Export weights
    os.makedirs(MODEL_SAVE_DIR, exist_ok=True)
    torch.save(model.state_dict(), MODEL_SAVE_PATH)
    print(f"\n[save] PyTorch weights standard export → {MODEL_SAVE_PATH}")

    # 6. Final ONNX compilation
    model.eval()
    dummy_input = torch.zeros(1, PAST_STEPS, 7).to(device)  # 7-dim features
    
    torch.onnx.export(
        model, 
        dummy_input, 
        ONNX_SAVE_PATH,
        input_names=["input"], 
        output_names=["output"],
        dynamic_axes={
            "input": {0: "batch"}, 
            "output": {0: "batch"}
        }
    )
    print(f"[save] ONNX Production Graph compiled → {ONNX_SAVE_PATH}")
    print("\n[success] AI Pipeline executed. Submodule Ready for Edge Microservice.")


if __name__ == '__main__':
    main()
