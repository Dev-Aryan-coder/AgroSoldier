/* ==========================================================================
   Home Page JavaScript (js/home.js)
   - Animated impact counters
   - Live simulated IoT sensor telemetry card in Hero
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  animateHeroCounters();
  simulateLiveTelemetry();
});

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
