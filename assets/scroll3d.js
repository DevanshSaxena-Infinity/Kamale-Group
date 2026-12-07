/* Interactive 3D Kamale Kinetic Scrollbar (Three.js r186) */
import * as THREE from "three";

(() => {
  const host = document.getElementById("scroll3d");
  if (!host) return;

  const canvas = host.querySelector("canvas");
  const tip = document.getElementById("s3d-tip");
  if (!canvas) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "low-power"
    });
  } catch (e) {
    return;
  }

  document.documentElement.classList.add("has-scroll3d");

  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);
  camera.position.set(0, 0, 10.5);

  /* Lighting for brushed gold & obsidian crystal */
  scene.add(new THREE.HemisphereLight(0xfff0cc, 0x161b29, 1.35));
  const keyLight = new THREE.DirectionalLight(0xffe7b3, 2.4);
  keyLight.position.set(3, 5, 6);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x4fd1c5, 1.1);
  rimLight.position.set(-4, -3, 4);
  scene.add(rimLight);

  const shuttleGlow = new THREE.PointLight(0xffd77d, 18, 6, 2);
  shuttleGlow.position.set(0, 0, 1.6);
  scene.add(shuttleGlow);

  /* 3D Rail Rig (rotates cleanly between vertical desktop and horizontal mobile) */
  const railGroup = new THREE.Group();
  scene.add(railGroup);

  const spineLength = 5.6;
  const spineGeo = new THREE.CylinderGeometry(0.045, 0.045, spineLength, 16);
  const spineMat = new THREE.MeshStandardMaterial({
    color: 0x3b3528,
    metalness: 0.78,
    roughness: 0.35
  });
  const spine = new THREE.Mesh(spineGeo, spineMat);
  railGroup.add(spine);

  /* Top/bottom end caps */
  const capGeo = new THREE.OctahedronGeometry(0.11, 0);
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd7b063,
    metalness: 0.9,
    roughness: 0.2
  });
  const topCap = new THREE.Mesh(capGeo, goldMat);
  topCap.position.y = spineLength / 2;
  const botCap = new THREE.Mesh(capGeo, goldMat);
  botCap.position.y = -spineLength / 2;
  railGroup.add(topCap, botCap);

  /* Section Waypoint Rings */
  const waypointsGroup = new THREE.Group();
  railGroup.add(waypointsGroup);
  const wpGeo = new THREE.TorusGeometry(0.14, 0.022, 10, 24);
  const wpBaseMat = new THREE.MeshStandardMaterial({
    color: 0x8e7239,
    metalness: 0.75,
    roughness: 0.32
  });
  const wpActiveMat = new THREE.MeshStandardMaterial({
    color: 0xf4d892,
    emissive: 0x705116,
    emissiveIntensity: 0.7,
    metalness: 0.9,
    roughness: 0.15
  });

  let sections = [];
  let wpMeshes = [];

  function computeSections() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const els = [...document.querySelectorAll("[data-s3d]")];
    sections = els.map((el) => {
      const top = el.getBoundingClientRect().top + scrollY;
      return {
        label: el.dataset.s3d || "Section",
        pct: Math.min(1, Math.max(0, top / maxScroll))
      };
    });
    if (!sections.length) {
      sections = [{ label: document.title.split("|")[0].trim(), pct: 0 }];
    }

    while (waypointsGroup.children.length) {
      waypointsGroup.remove(waypointsGroup.children[0]);
    }
    wpMeshes = sections.map((sec) => {
      const ring = new THREE.Mesh(wpGeo, wpBaseMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = (0.5 - sec.pct) * (spineLength - 0.5);
      waypointsGroup.add(ring);
      return ring;
    });
  }

  /* Sculpted 3D Gold Prism Shuttle */
  const shuttle = new THREE.Group();
  railGroup.add(shuttle);

  const crystalGeo = new THREE.OctahedronGeometry(0.32, 0);
  const crystalMat = new THREE.MeshPhysicalMaterial({
    color: 0xf0cf83,
    emissive: 0x52390b,
    emissiveIntensity: 0.4,
    metalness: 0.88,
    roughness: 0.14,
    clearcoat: 0.8,
    clearcoatRoughness: 0.12
  });
  const crystal = new THREE.Mesh(crystalGeo, crystalMat);
  crystal.scale.set(0.86, 1.32, 0.86);
  shuttle.add(crystal);

  const gyroGeo = new THREE.TorusGeometry(0.45, 0.032, 14, 36);
  const gyroMat = new THREE.MeshStandardMaterial({
    color: 0xd7b063,
    metalness: 0.92,
    roughness: 0.18
  });
  const gyro = new THREE.Mesh(gyroGeo, gyroMat);
  gyro.rotation.x = Math.PI / 3;
  shuttle.add(gyro);

  const coreGeo = new THREE.TorusGeometry(0.56, 0.016, 10, 36);
  const coreMat = new THREE.MeshBasicMaterial({
    color: 0x4fd1c5,
    transparent: true,
    opacity: 0.55
  });
  const outerRing = new THREE.Mesh(coreGeo, coreMat);
  outerRing.rotation.y = Math.PI / 2.4;
  shuttle.add(outerRing);

  /* State & Sizing */
  let isHorizontal = false;
  let hovered = false;
  let dragging = false;
  let currentP = 0;
  let targetP = 0;
  let hoverScale = 1;
  let lastY = scrollY;
  let velocity = 0;

  function resize() {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    isHorizontal = innerWidth <= 900;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    if (isHorizontal) {
      railGroup.rotation.z = Math.PI / 2;
      camera.fov = 26;
      camera.position.set(0, 0, 5.2);
    } else {
      railGroup.rotation.z = 0;
      camera.fov = 32;
      camera.position.set(0, 0, 10.6);
    }
    camera.updateProjectionMatrix();
    computeSections();
  }

  function getScrollFraction() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    return Math.min(1, Math.max(0, scrollY / maxScroll));
  }

  function scrubToClientPos(clientX, clientY) {
    const rect = host.getBoundingClientRect();
    const raw = isHorizontal
      ? (clientX - rect.left - 14) / Math.max(1, rect.width - 28)
      : (clientY - rect.top - 18) / Math.max(1, rect.height - 36);
    const p = Math.min(1, Math.max(0, raw));
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    window.scrollTo({ top: p * maxScroll, behavior: "instant" });
    updateScrollState();
  }

  function updateScrollState() {
    targetP = getScrollFraction();
    const pctInt = Math.round(targetP * 100);
    host.setAttribute("aria-valuenow", String(pctInt));

    let activeIdx = 0;
    for (let i = 0; i < sections.length; i++) {
      if (targetP + 0.04 >= sections[i].pct) activeIdx = i;
    }
    wpMeshes.forEach((m, i) => {
      m.material = i === activeIdx ? wpActiveMat : wpBaseMat;
      m.scale.setScalar(i === activeIdx ? 1.4 : 1);
    });

    if (tip) {
      const label = sections[activeIdx]?.label || "Scroll";
      tip.textContent = `${label} · ${pctInt}%`;
      if (!isHorizontal) {
        tip.style.setProperty("--ty", (8 + targetP * 84).toFixed(1) + "%");
      }
    }
  }

  /* Pointer & Keyboard Interaction */
  host.addEventListener("pointerenter", () => (hovered = true));
  host.addEventListener("pointerleave", () => {
    if (!dragging) hovered = false;
  });

  host.addEventListener("pointerdown", (e) => {
    dragging = true;
    host.classList.add("dragging");
    host.setPointerCapture(e.pointerId);
    scrubToClientPos(e.clientX, e.clientY);
  });

  host.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    scrubToClientPos(e.clientX, e.clientY);
  });

  const endDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    host.classList.remove("dragging");
    if (host.hasPointerCapture(e.pointerId)) host.releasePointerCapture(e.pointerId);
    if (!host.matches(":hover")) hovered = false;
  };
  host.addEventListener("pointerup", endDrag);
  host.addEventListener("pointercancel", endDrag);

  host.addEventListener("keydown", (e) => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    let delta = 0;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") delta = 0.06;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") delta = -0.06;
    else if (e.key === "PageDown") delta = 0.25;
    else if (e.key === "PageUp") delta = -0.25;
    else if (e.key === "Home") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    } else if (e.key === "End") {
      e.preventDefault();
      window.scrollTo({ top: maxScroll, behavior: "smooth" });
      return;
    }
    if (delta !== 0) {
      e.preventDefault();
      const nextP = Math.min(1, Math.max(0, getScrollFraction() + delta));
      window.scrollTo({ top: nextP * maxScroll, behavior: "smooth" });
    }
  });

  /* Render Loop */
  const timer = new THREE.Timer();
  timer.connect(document);

  function renderFrame(dt, elapsed) {
    const smoothDt = Math.min(dt, 0.05);
    const curY = scrollY;
    const instantVel = Math.abs(curY - lastY);
    lastY = curY;
    velocity = THREE.MathUtils.damp(velocity, Math.min(1.5, instantVel * 0.015), 8, smoothDt);

    currentP = reduceMotion ? targetP : THREE.MathUtils.damp(currentP, targetP, 14, smoothDt);
    const shuttleY = (0.5 - currentP) * (spineLength - 0.5);
    shuttle.position.y = shuttleY;
    shuttleGlow.position.set(isHorizontal ? -shuttleY : 0, isHorizontal ? 0 : shuttleY, 1.6);

    const targetScale = dragging ? 1.24 : hovered ? 1.15 : 1 + velocity * 0.12;
    hoverScale = reduceMotion ? 1 : THREE.MathUtils.damp(hoverScale, targetScale, 12, smoothDt);
    shuttle.scale.setScalar(hoverScale);

    if (reduceMotion) {
      crystal.rotation.y = currentP * Math.PI * 2;
    } else {
      crystal.rotation.y = elapsed * 0.8 + currentP * Math.PI * 4 + velocity * 1.4;
      gyro.rotation.y = -elapsed * 1.1 - currentP * Math.PI * 2;
      gyro.rotation.z = elapsed * 0.45;
      outerRing.rotation.x = elapsed * 0.7;
    }
    renderer.render(scene, camera);
  }

  function animate() {
    if (document.hidden) return;
    timer.update();
    renderFrame(timer.getDelta(), timer.getElapsed());
  }

  resize();
  updateScrollState();

  if (reduceMotion) {
    renderFrame(0.016, 0);
  } else {
    renderer.setAnimationLoop(animate);
  }

  addEventListener(
    "scroll",
    () => {
      updateScrollState();
      if (reduceMotion) renderFrame(0.016, 0);
    },
    { passive: true }
  );
  addEventListener("resize", () => {
    resize();
    updateScrollState();
    if (reduceMotion) renderFrame(0.016, 0);
  });
  window.addEventListener("kamale:layout", () => {
    computeSections();
    updateScrollState();
    if (reduceMotion) renderFrame(0.016, 0);
  });
})();
