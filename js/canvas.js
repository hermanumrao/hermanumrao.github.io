(() => {
  'use strict';

  const canvas = document.getElementById('lidar-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0;
  let height = 0;
  let mode = 'slam';
  let angle = 0;
  let pointer = { x: -999, y: -999 };
  let animId = null;

  // Generate spherical 3D point cloud for SLAM mode
  const cloudPoints = Array.from({ length: 340 }, () => {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const radius = 140 + Math.random() * 190;
    return {
      ox: radius * Math.sin(phi) * Math.cos(theta),
      oy: radius * Math.sin(phi) * Math.sin(theta) * 0.65,
      oz: radius * Math.cos(phi)
    };
  });

  // Waypoints for Nav2 Pure Pursuit simulation
  const navNodes = [
    { rx: 0.16, ry: 0.72 },
    { rx: 0.34, ry: 0.42 },
    { rx: 0.56, ry: 0.64 },
    { rx: 0.78, ry: 0.32 },
    { rx: 0.88, ry: 0.58 }
  ];

  // UWB / mmWave anchors
  const uwbAnchors = [
    { rx: 0.22, ry: 0.28 },
    { rx: 0.78, ry: 0.24 },
    { rx: 0.74, ry: 0.78 },
    { rx: 0.25, ry: 0.76 }
  ];

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawSlamMode(time) {
    const cx = width * 0.62;
    const cy = height * 0.5;
    const focal = 560;
    const ca = Math.cos(angle);
    const sa = Math.sin(angle);

    // Subtle radar rings around point cloud origin
    ctx.strokeStyle = 'rgba(0, 229, 153, 0.08)';
    ctx.lineWidth = 1;
    [110, 190, 270].forEach(r => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Sweeping LiDAR beam
    const sweep = (time * 0.0011) % (Math.PI * 2);
    const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, 290);
    grad.addColorStop(0, 'rgba(0, 229, 153, 0.16)');
    grad.addColorStop(1, 'rgba(0, 229, 153, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, 290, sweep - 0.35, sweep);
    ctx.closePath();
    ctx.fill();

    for (const p of cloudPoints) {
      const rx = p.ox * ca - p.oz * sa;
      const rz = p.ox * sa + p.oz * ca;
      const scale = focal / (focal + rz);
      let px = cx + rx * scale;
      let py = cy + p.oy * scale;

      const dx = px - pointer.x;
      const dy = py - pointer.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 110 && dist > 0) {
        const push = (110 - dist) * 0.14;
        px += (dx / dist) * push;
        py += (dy / dist) * push;
      }

      const alpha = Math.max(0.15, Math.min(0.85, (rz + 320) / 560));
      const size = 1.1 + scale * 1.4;
      ctx.fillStyle = scale > 1.05
        ? `rgba(56, 189, 248, ${alpha})`
        : `rgba(0, 229, 153, ${alpha * 0.85})`;
      ctx.fillRect(px, py, size, size);
    }
  }

  function drawNavMode(time) {
    const pts = navNodes.map(n => ({ x: n.rx * width, y: n.ry * height }));

    // Planned global path
    ctx.save();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.38)';
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 7]);
    ctx.beginPath();
    pts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
    ctx.stroke();
    ctx.restore();

    // Waypoint markers
    pts.forEach((pt, idx) => {
      ctx.fillStyle = 'rgba(0, 229, 153, 0.25)';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 12, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#00e599';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(238, 242, 247, 0.55)';
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.fillText(`WP_${idx + 1}`, pt.x + 12, pt.y - 8);
    });

    // Moving rover along path
    const segCount = pts.length - 1;
    const progress = ((time * 0.00018) % 1) * segCount;
    const segIdx = Math.min(segCount - 1, Math.floor(progress));
    const t = progress - segIdx;
    const a = pts[segIdx];
    const b = pts[segIdx + 1];
    const rx = a.x + (b.x - a.x) * t;
    const ry = a.y + (b.y - a.y) * t;
    const heading = Math.atan2(b.y - a.y, b.x - a.x);

    // Local costmap radius
    ctx.strokeStyle = 'rgba(0, 229, 153, 0.25)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(rx, ry, 52, 0, Math.PI * 2);
    ctx.stroke();

    // Rover chassis
    ctx.save();
    ctx.translate(rx, ry);
    ctx.rotate(heading);
    ctx.fillStyle = '#00e599';
    ctx.beginPath();
    ctx.moveTo(14, 0);
    ctx.lineTo(-10, -8);
    ctx.lineTo(-6, 0);
    ctx.lineTo(-10, 8);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawUwbMode(time) {
    const targetX = pointer.x > 0 ? pointer.x : width * 0.62 + Math.cos(time * 0.0007) * 90;
    const targetY = pointer.y > 0 ? pointer.y : height * 0.5 + Math.sin(time * 0.0009) * 70;

    uwbAnchors.forEach((anc, i) => {
      const ax = anc.rx * width;
      const ay = anc.ry * height;

      // Expanding UWB / mmWave pulses
      for (let k = 0; k < 3; k++) {
        const phase = ((time * 0.00045 + k * 0.33 + i * 0.17) % 1);
        const r = phase * 220;
        ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - phase) * 0.28})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(ax, ay, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Range vector to tracked node
      ctx.strokeStyle = 'rgba(0, 229, 153, 0.25)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(targetX, targetY);
      ctx.stroke();

      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(ax - 4, ay - 4, 8, 8);

      const distM = (Math.hypot(targetX - ax, targetY - ay) * 0.025).toFixed(2);
      ctx.fillStyle = 'rgba(238, 242, 247, 0.55)';
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.fillText(`ANC_${i + 1}: ${distM}m`, ax + 10, ay - 8);
    });

    // Tracked tag
    ctx.fillStyle = '#00e599';
    ctx.beginPath();
    ctx.arc(targetX, targetY, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  function render(time) {
    ctx.clearRect(0, 0, width, height);
    angle += 0.0022;

    if (mode === 'slam') drawSlamMode(time);
    else if (mode === 'nav') drawNavMode(time);
    else drawUwbMode(time);

    if (!prefersReducedMotion.matches) {
      animId = requestAnimationFrame(render);
    }
  }

  window.setHeroSimMode = (nextMode) => {
    mode = nextMode;
    if (prefersReducedMotion.matches) {
      render(performance.now());
    }
  };

  canvas.parentElement.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
  });

  canvas.parentElement.addEventListener('mouseleave', () => {
    pointer.x = -999;
    pointer.y = -999;
  });

  window.addEventListener('resize', () => {
    resize();
    if (prefersReducedMotion.matches) render(performance.now());
  });

  resize();
  if (prefersReducedMotion.matches) {
    render(0);
  } else {
    animId = requestAnimationFrame(render);
  }
})();

