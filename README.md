# Herman Singh Umrao — Robotics & Edge AI Portfolio

Static, zero-build-step portfolio website built for **GitHub Pages**, showcasing autonomous navigation (ROS 2 / Nav2), 3D SLAM & perception (LiDAR, mmWave radar, UWB, RGB-D), UAV/AMR/AGV/UGV systems, robotic arms, embedded firmware, research experience, technical articles, and freelance engineering services.

## Structure

```text
.
├── index.html                  # Semantic single-page layout
├── styles.css                  # Responsive dark telemetry UI styles
├── .nojekyll                   # Bypass Jekyll on GitHub Pages
├── js/
│   ├── data.js                 # Services, projects, stack, experience, articles, videos
│   ├── canvas.js               # Interactive hero simulation (SLAM, Nav2, UWB/Radar)
│   └── main.js                 # Rendering, filters, modal, live GitHub sync, inquiry form
└── assets/
    ├── avatar.jpg
    └── Herman_Singh_Umrao_Resume.pdf
```

## Run Locally

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deploy on GitHub Pages

1. Push this directory to your `hermanumrao.github.io` repository (or any GitHub repository).
2. In the GitHub repository go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
4. Your site will be live at `https://hermanumrao.github.io/` (or `https://<username>.github.io/<repo>/`).

