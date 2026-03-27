import torch
import torch.nn as nn


class TrajectoryModel(nn.Module):
    def __init__(self):
        super().__init__()

        self.lstm = nn.LSTM(
            input_size=7,   # x, y, vx, vy, social_dx, social_dy, cnt
            hidden_size=64,
            num_layers=2,
            batch_first=True,
            dropout=0.1,
        )

        self.fc = nn.Linear(64, 24)  # 12 timesteps * 2 (x,y)

    def forward(self, x):
        out, _ = self.lstm(x)
        out = out[:, -1]          # take last timestep hidden state
        out = self.fc(out)
        return out.view(-1, 12, 2)  # (batch, 12 steps, 2 coords)