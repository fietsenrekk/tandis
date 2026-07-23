/* Tandis signature element — enamel object + chrome orbit (Three.js, lazy, post-LCP).
   Loaded only on capable devices without reduced-motion (see main.js).
   If anything here fails, the static fallback image simply stays. */
import * as THREE from "./three.module.min.js";

(function () {
  "use strict";
  const stage = document.querySelector("[data-hero-stage]");
  if (!stage || stage.querySelector("canvas")) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  } catch (e) { return; }

  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(DPR);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 0.15, 7.2);

  /* Procedural studio environment: soft vertical gradient + one bright key band.
     Replaces an HDRI download — zero network cost, enough for enamel + chrome. */
  const w = 128, h = 64, data = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const t = y / h;
      let v = 190 + 50 * t;                                   // floor→sky lift
      if (t > 0.58 && t < 0.78) v = 255;                      // key light band
      if (t < 0.12) v = 120;                                  // dark floor for contrast in chrome
      data[i] = v * 0.985; data[i + 1] = v; data[i + 2] = v * 1.005; data[i + 3] = 255;
    }
  }
  const envTex = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
  envTex.mapping = THREE.EquirectangularReflectionMapping;
  envTex.needsUpdate = true;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromEquirectangular(envTex).texture;
  scene.environment = env;
  envTex.dispose(); pmrem.dispose();

  /* Enamel object — lathe of a molar-ish crown profile, gently asymmetric via scale */
  const pts = [];
  const profile = [
    [0.0, -1.35], [0.36, -1.3], [0.55, -1.05], [0.62, -0.7], [0.6, -0.35],
    [0.68, 0.0], [0.86, 0.35], [1.0, 0.7], [1.02, 0.95], [0.92, 1.15], [0.6, 1.28], [0.0, 1.32]
  ];
  profile.forEach(([x, y]) => pts.push(new THREE.Vector2(x, y)));
  const toothGeo = new THREE.LatheGeometry(pts, 64);
  const enamel = new THREE.MeshPhysicalMaterial({
    color: 0xfbfaf8, roughness: 0.34, metalness: 0,
    clearcoat: 1, clearcoatRoughness: 0.22, envMapIntensity: 0.9,
    sheen: 0.4, sheenColor: 0xeceae4
  });
  const tooth = new THREE.Mesh(toothGeo, enamel);
  tooth.scale.set(1, 1, 0.82);
  tooth.rotation.z = -0.06;

  /* The silver orbit — one thin chrome ring */
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(2.05, 0.028, 24, 160),
    new THREE.MeshStandardMaterial({ color: 0xd8dee0, metalness: 1, roughness: 0.08, envMapIntensity: 1.6 })
  );
  ring.rotation.x = Math.PI / 2 - 0.38;

  const group = new THREE.Group();
  group.add(tooth); group.add(ring);
  group.rotation.z = 0.05;
  scene.add(group);

  const dir = new THREE.DirectionalLight(0xffffff, 1.1);
  dir.position.set(3, 5, 4);
  scene.add(dir, new THREE.AmbientLight(0xf4f2ee, 0.55));

  /* Sizing */
  function resize() {
    const r = stage.getBoundingClientRect();
    const size = Math.max(240, Math.min(r.width, r.height));
    renderer.setSize(size, size, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    camera.aspect = 1; camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  /* Input: scroll advances the orbit a little; pointer parallax measured in millimetres */
  let targetRX = 0, targetRY = 0;
  window.addEventListener("pointermove", (e) => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    targetRY = nx * 0.05; targetRX = ny * 0.035;
  }, { passive: true });

  /* Render loop — paused off-screen and on hidden tab */
  let running = false, rafId = 0;
  const clock = new THREE.Clock();
  function frame() {
    if (!running) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    const scrollTurn = window.scrollY * 0.0011;
    ring.rotation.z += dt * 0.16;                       // slow constant orbit
    group.rotation.y += ((scrollTurn * 0.6 + targetRY) - group.rotation.y) * 0.04;
    group.rotation.x += ((targetRX * 0.6) - group.rotation.x) * 0.04;
    tooth.rotation.y += dt * 0.05;                      // barely-there drift
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(frame);
  }
  function setRunning(on) {
    if (on === running) return;
    running = on;
    if (on) { clock.getDelta(); rafId = requestAnimationFrame(frame); }
    else cancelAnimationFrame(rafId);
  }
  new IntersectionObserver((en) => setRunning(en[0].isIntersecting && !document.hidden), { threshold: 0.02 }).observe(stage);
  document.addEventListener("visibilitychange", () => setRunning(!document.hidden && running !== null));

  /* Mount: render one warm-up frame, then crossfade over the static image */
  stage.appendChild(renderer.domElement);
  renderer.render(scene, camera);
  requestAnimationFrame(() => {
    stage.classList.add("gl-ready");
    setRunning(true);
  });
})();
