"""
export_onnx.py — Export trained PyTorch model to ONNX format
============================================================
Run AFTER training:
    python src/model/export_onnx.py

Output: model/trajectory_model.onnx
"""

import os
import sys
import torch

# Ensure model.py is importable
sys.path.insert(0, os.path.join(os.path.dirname(__file__)))
from model import TrajectoryModel

WEIGHTS_PATH = os.path.join(os.path.dirname(__file__), '..', '..', 'model', 'trajectory_model.pth')
ONNX_PATH    = os.path.join(os.path.dirname(__file__), '..', '..', 'model', 'trajectory_model.onnx')

def export():
    weights = os.path.abspath(WEIGHTS_PATH)
    onnx_out = os.path.abspath(ONNX_PATH)

    if not os.path.exists(weights):
        print(f"[ERROR] Weights not found: {weights}")
        print("  Run train.py first.")
        sys.exit(1)

    print(f"[export] Loading weights from: {weights}")
    model = TrajectoryModel()
    model.load_state_dict(torch.load(weights, map_location='cpu'))
    model.eval()

    # Dummy input: batch=1, seq=8, features=4
    dummy_input = torch.zeros(1, 8, 4)

    print(f"[export] Exporting to: {onnx_out}")
    torch.onnx.export(
        model,
        dummy_input,
        onnx_out,
        export_params=True,
        opset_version=14,
        do_constant_folding=True,
        input_names=["input"],
        output_names=["output"],
        dynamic_axes={
            "input":  {0: "batch_size"},
            "output": {0: "batch_size"},
        },
    )

    print(f"[export] ✓ Done. File size: {os.path.getsize(onnx_out) / 1024:.1f} KB")
    print()
    print("  Next: restart FastAPI — it will auto-load the ONNX model.")
    print(f"  Verify: curl http://localhost:8000/health")


if __name__ == '__main__':
    export()
