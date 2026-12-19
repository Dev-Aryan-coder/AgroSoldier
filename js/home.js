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

  const gl = canvas.getContext("webgl", { alpha: false, antialias: true })
          || canvas.getContext("experimental-webgl");
  if (!gl) return; // Fallback blurred <img> stays visible

  const fallbackImg = document.querySelector(".hero-shader-img");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const vertexSrc = `
    attribute vec2 a_position;
    varying vec2 v_uv;
    void main() {
      v_uv = a_position * 0.5 + 0.5;
      gl_Position = vec4(a_position, 0.0, 1.0);
    }
  `;

  // Photorealistic Rain-on-Glass GLSL Fragment Shader
  // Refracts & sharpens the real background texture inside each droplet
  const fragmentSrc = `
    precision highp float;

    varying vec2 v_uv;
    uniform sampler2D u_texture;
    uniform vec2 u_resolution;
    uniform vec2 u_texSize;
    uniform float u_time;

    vec3 N13(float p) {
      vec3 p3 = fract(vec3(p) * vec3(.1031, .11369, .13787));
      p3 += dot(p3, p3.yzx + 19.19);
      return fract(vec3((p3.x + p3.y) * p3.z, (p3.x + p3.z) * p3.y, (p3.y + p3.z) * p3.x));
    }

    float N(float t) {
      return fract(sin(t * 12345.564) * 7658.76);
    }

    float Saw(float b, float t) {
      return smoothstep(0.0, b, t) * smoothstep(1.0, b, t);
    }

    vec2 coverUV(vec2 uv, vec2 res, vec2 texRes) {
      float screenAspect = res.x / res.y;
      float texAspect = texRes.x / max(texRes.y, 1.0);
      vec2 scale = vec2(1.0);
      if (screenAspect > texAspect) {
        scale.y = texAspect / screenAspect;
      } else {
        scale.x = screenAspect / texAspect;
      }
      return (uv - 0.5) * scale + 0.5;
    }

    vec2 DropLayer2(vec2 uv, float t) {
      vec2 UV = uv;
      uv.y += t * 0.75;
      vec2 a = vec2(6.0, 1.0);
      vec2 grid = a * 2.0;
      vec2 id = floor(uv * grid);

      float colShift = N(id.x);
      uv.y += colShift;

      id = floor(uv * grid);
      vec3 n = N13(id.x * 35.2 + id.y * 2376.1);
      vec2 st = fract(uv * grid) - vec2(0.5, 0.0);

      float x = n.x - 0.5;
      float y = UV.y * 20.0;
      float wiggle = sin(y + sin(y));
      x += wiggle * (0.5 - abs(x)) * (n.z - 0.5);
      x *= 0.7;
      float ti = fract(t + n.z);
      y = (Saw(0.85, ti) - 0.5) * 0.9 + 0.5;
      vec2 p = vec2(x, y);

      float d = length((st - p) * a.yx);
      float mainDrop = smoothstep(0.4, 0.0, d);

      float r = sqrt(smoothstep(1.0, y, st.y));
      float cd = abs(st.x - x);
      float trail = smoothstep(0.23 * r, 0.15 * r * r, cd);
      float trailFront = smoothstep(-0.02, 0.02, st.y - y);
      trail *= trailFront * r * r;

      y = UV.y;
      float trail2 = smoothstep(0.2 * r, 0.0, cd);
      float droplets = max(0.0, (sin(y * (1.0 - y) * 120.0) - st.y)) * trail2 * trailFront * n.z;
      y = fract(y * 10.0) + (st.y - 0.5);
      float dd = length(st - vec2(x, y));
      droplets = smoothstep(0.3, 0.0, dd);
      float m = mainDrop + droplets * r * trailFront;

      return vec2(m, trail);
    }

    float StaticDrops(vec2 uv, float t) {
      uv *= 40.0;
      vec2 id = floor(uv);
      uv = fract(uv) - 0.5;
      vec3 n = N13(id.x * 107.45 + id.y * 3543.654);
      vec2 p = (n.xy - 0.5) * 0.7;
      float d = length(uv - p);

      float fade = Saw(0.025, fract(t + n.z));
      return smoothstep(0.3, 0.0, d) * fract(n.z * 10.0) * fade;
    }

    vec2 Drops(vec2 uv, float t, float l0, float l1, float l2) {
      float s = StaticDrops(uv, t) * l0;
      vec2 m1 = DropLayer2(uv, t) * l1;
      vec2 m2 = DropLayer2(uv * 1.85, t) * l2;

      float c = s + m1.x + m2.x;
      c = smoothstep(0.3, 1.0, c);
      return vec2(c, max(m1.y * l0, m2.y * l1));
    }

    vec3 sampleBlur(vec2 uv, float blurAmount) {
      vec3 col = vec3(0.0);
      float total = 0.0;
      // 13-tap smooth bokeh blur matching glass backdrop blur
      float r = blurAmount * 0.014;
      vec2 offsets[13];
      offsets[0]  = vec2( 0.0,  0.0);
      offsets[1]  = vec2( 1.0,  0.0);
      offsets[2]  = vec2(-1.0,  0.0);
      offsets[3]  = vec2( 0.0,  1.0);
      offsets[4]  = vec2( 0.0, -1.0);
      offsets[5]  = vec2( 0.7,  0.7);
      offsets[6]  = vec2(-0.7,  0.7);
      offsets[7]  = vec2( 0.7, -0.7);
      offsets[8]  = vec2(-0.7, -0.7);
      offsets[9]  = vec2( 1.5,  0.6);
      offsets[10] = vec2(-1.5, -0.6);
      offsets[11] = vec2(-0.6,  1.5);
      offsets[12] = vec2( 0.6, -1.5);

      for (int i = 0; i < 13; i++) {
        vec2 suv = clamp(uv + offsets[i] * r, 0.002, 0.998);
        col += texture2D(u_texture, suv).rgb;
        total += 1.0;
      }
      return col / total;
    }

    void main() {
      vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
      vec2 baseUV = coverUV(vec2(v_uv.x, 1.0 - v_uv.y), u_resolution, u_texSize);

      float T = u_time;
      float t = T * 0.16;

      vec2 c = Drops(uv, t, 1.0, 1.0, 0.85);

      // Compute drop normals for realistic light refraction
      vec2 e = vec2(0.001, 0.0);
      float cx = Drops(uv + e, t, 1.0, 1.0, 0.85).x;
      float cy = Drops(uv + e.yx, t, 1.0, 1.0, 0.85).x;
      vec2 n = vec2(cx - c.x, cy - c.x);

      // Frosted blur outside drops, crystal sharp & refracted inside drops
      float focus = mix(1.0, 0.0, smoothstep(0.1, 0.25, c.y));
      focus *= (1.0 - smoothstep(0.05, 0.2, c.x));

      vec2 refractedUV = clamp(baseUV + n * 0.35, 0.002, 0.998);
      vec3 blurredCol = sampleBlur(refractedUV, 1.0);
      vec3 sharpCol = texture2D(u_texture, refractedUV).rgb;
      vec3 col = mix(sharpCol, blurredCol, focus);

      // Subtle cool glass rim + specular highlight
      float spec = pow(clamp(dot(normalize(vec3(n * 8.0, 1.0)), normalize(vec3(-0.35, 0.5, 0.8))), 0.0, 1.0), 28.0);
      col += vec3(0.92, 0.97, 1.0) * spec * smoothstep(0.05, 0.4, c.x) * 0.45;

      // Very gentle vignette
      float vig = 1.0 - dot(v_uv - 0.5, v_uv - 0.5) * 0.45;
      col *= vig;

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  function compileShader(type, src) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.warn("Shader compile error:", gl.getShaderInfoLog(shader));
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  const vs = compileShader(gl.VERTEX_SHADER, vertexSrc);
  const fs = compileShader(gl.FRAGMENT_SHADER, fragmentSrc);
  if (!vs || !fs) return;

  const program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  const posLoc = gl.getAttribLocation(program, "a_position");
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const resLoc = gl.getUniformLocation(program, "u_resolution");
  const texSizeLoc = gl.getUniformLocation(program, "u_texSize");
  const timeLoc = gl.getUniformLocation(program, "u_time");
  const texLoc = gl.getUniformLocation(program, "u_texture");

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  let texW = 1600;
  let texH = 1000;
  let ready = false;

  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    texW = img.naturalWidth || 1600;
    texH = img.naturalHeight || 1000;
    try {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.uniform1i(texLoc, 0);
      ready = true;
      if (fallbackImg) fallbackImg.classList.add("shader-ready");
      renderFrame(performance.now());
    } catch (err) {
      // On file:// protocol, WebGL blocks local images; fallback blurred <img> stays visible
      console.warn("WebGL local texture unavailable, using CSS fallback:", err);
    }
  };
  img.onerror = () => {
    if (!img.dataset.retried) {
      img.dataset.retried = "1";
      img.src = "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80";
    }
  };
  img.src = location.protocol === "file:"
    ? "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80"
    : "images/hero-farm.jpg";

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
  }

  const startTime = performance.now();
  function renderFrame(now) {
    if (!ready) return;
    const elapsed = (now - startTime) * 0.001 + 12.0;
    gl.uniform2f(resLoc, canvas.width, canvas.height);
    gl.uniform2f(texSizeLoc, texW, texH);
    gl.uniform1f(timeLoc, elapsed);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    if (!prefersReduced) {
      requestAnimationFrame(renderFrame);
    }
  }

  resize();
  window.addEventListener("resize", () => {
    resize();
    if (prefersReduced && ready) renderFrame(performance.now());
  });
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
