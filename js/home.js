/* ==========================================================================
   Home Page JavaScript (js/home.js)
   - Animated impact counters
   - Live simulated IoT sensor telemetry card in Hero
   - Pure Canvas Raindrop Glass Shader effect for Hero Banner
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initRaindropShader();
  animateHeroCounters();
  simulateLiveTelemetry();
});

function initRaindropShader() {
  const canvas = document.getElementById("raindropCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let staticDrops = [];
  let movingDrops = [];

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedDrops();
  }

  function seedDrops() {
    const staticCount = Math.min(110, Math.floor((width * height) / 9000));
    staticDrops = Array.from({ length: staticCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.5 + Math.random() * 4.2,
      alpha: 0.16 + Math.random() * 0.28
    }));

    const movingCount = Math.min(26, Math.max(10, Math.floor(width / 55)));
    movingDrops = Array.from({ length: movingCount }, () => createMovingDrop(true));
  }

  function createMovingDrop(randomY = false) {
    const r = 3.2 + Math.random() * 5.2;
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -r * 4,
      r,
      vy: 0.45 + Math.random() * 1.15,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.02 + Math.random() * 0.03,
      trailLength: 28 + Math.random() * 75,
      alpha: 0.35 + Math.random() * 0.3
    };
  }

  function drawDrop(x, y, r, alpha) {
    // Subtle dark refraction rim
    const grad = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r * 1.15);
    grad.addColorStop(0, `rgba(255, 255, 255, ${alpha * 0.95})`);
    grad.addColorStop(0.45, `rgba(200, 240, 255, ${alpha * 0.25})`);
    grad.addColorStop(0.85, `rgba(10, 30, 20, ${alpha * 0.35})`);
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");

    ctx.beginPath();
    ctx.ellipse(x, y, r * 0.88, r * 1.15, 0, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    // Specular glint
    ctx.beginPath();
    ctx.arc(x - r * 0.28, y - r * 0.35, Math.max(0.7, r * 0.22), 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.85, alpha * 1.4)})`;
    ctx.fill();
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    // Draw stationary condensation droplets
    for (let i = 0; i < staticDrops.length; i++) {
      const d = staticDrops[i];
      drawDrop(d.x, d.y, d.r, d.alpha);
    }

    // Draw sliding raindrops with subtle wet trail
    for (let i = 0; i < movingDrops.length; i++) {
      const d = movingDrops[i];
      if (!prefersReduced) {
        d.wobble += d.wobbleSpeed;
        d.y += d.vy + Math.sin(d.wobble) * 0.22;
        d.x += Math.sin(d.wobble * 1.3) * 0.14;
        if (d.y - d.trailLength > height + d.r * 2) {
          movingDrops[i] = createMovingDrop(false);
          continue;
        }
      }

      const trailGrad = ctx.createLinearGradient(d.x, d.y - d.trailLength, d.x, d.y);
      trailGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
      trailGrad.addColorStop(1, `rgba(220, 245, 255, ${d.alpha * 0.35})`);

      ctx.beginPath();
      ctx.moveTo(d.x, d.y - d.trailLength);
      ctx.lineTo(d.x, d.y);
      ctx.strokeStyle = trailGrad;
      ctx.lineWidth = Math.max(1, d.r * 0.55);
      ctx.lineCap = "round";
      ctx.stroke();

      drawDrop(d.x, d.y, d.r, d.alpha);
    }

    if (!prefersReduced) {
      requestAnimationFrame(render);
    }
  }

  resize();
  render();
  window.addEventListener("resize", resize);
}

function animateHeroCounters() {
  const counters = document.querySelectorAll("[data-count]");
  counters.forEach((el) => {
    const target = Number(el.getAttribute("data-count"));
    const suffix = el.getAttribute("data-suffix") || "";
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 40));

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target.toLocaleString("en-IN") + suffix;
        clearInterval(timer);
      } else {
        el.textContent = current.toLocaleString("en-IN") + suffix;
      }
    }, 30);
  });
}

function simulateLiveTelemetry() {
  const moistureEl = document.getElementById("telemetryMoisture");
  const tempEl = document.getElementById("telemetryTemp");
  const phEl = document.getElementById("telemetryPh");

  if (!moistureEl || !tempEl || !phEl) return;

  setInterval(() => {
    const moisture = (42 + Math.random() * 4).toFixed(1);
    const temp = (26.5 + Math.random() * 1.4).toFixed(1);
    const ph = (6.6 + Math.random() * 0.2).toFixed(1);

    moistureEl.textContent = `${moisture}%`;
    tempEl.textContent = `${temp}°C`;
    phEl.textContent = ph;
  }, 3500);
}
