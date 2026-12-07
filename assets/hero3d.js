/* Interactive 3D Kamale Group Atelier Sculpture (Three.js r186) */
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

(() => {
  const host = document.getElementById("stage3d");
  if (!host) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
  } catch (e) {
    return;
  }

  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.setClearColor(0x000000, 0);

  host.insertBefore(renderer.domElement, host.firstChild);
  host.classList.add("ready");

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80);
  camera.position.set(0, 0.35, 10.6);

  /* Studio Environment Reflection for Realistic Metallic Gold */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  scene.environment = pmrem.fromScene(room, 0.04).texture;
  scene.environmentIntensity = 0.9;
  room.dispose();
  pmrem.dispose();

  /* Three-Point Lighting */
  const keyLight = new THREE.DirectionalLight(0xffe6b3, 2.2);
  keyLight.position.set(5, 7, 6);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0x4fd1c5, 0.85);
  fillLight.position.set(-6, 2, 4);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xffffff, 1.3);
  rimLight.position.set(-2, 5, -7);
  scene.add(rimLight);

  /* Shared PBR Materials */
  const goldMat = new THREE.MeshPhysicalMaterial({
    color: 0xd7b063,
    metalness: 0.92,
    roughness: 0.18,
    clearcoat: 0.65,
    clearcoatRoughness: 0.15
  });
  const brightGoldMat = new THREE.MeshStandardMaterial({
    color: 0xf1d490,
    metalness: 0.88,
    roughness: 0.16
  });
  const obsidianMat = new THREE.MeshStandardMaterial({
    color: 0x121622,
    metalness: 0.55,
    roughness: 0.32
  });
  const ivoryMat = new THREE.MeshStandardMaterial({
    color: 0xf4efe6,
    metalness: 0.08,
    roughness: 0.45
  });
  const holoMat = new THREE.MeshStandardMaterial({
    color: 0x4fd1c5,
    emissive: 0x1d7069,
    emissiveIntensity: 0.65,
    metalness: 0.35,
    roughness: 0.25
  });

  /* Centerpiece: Extruded 3D Kamale "K" Emblem */
  function buildKamaleEmblem() {
    const group = new THREE.Group();
    const extrudeOpts = {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.04,
      bevelSegments: 3
    };

    // Left vertical pillar (split geometric bar)
    const pillar = new THREE.Shape();
    pillar.moveTo(-0.92, -1.05);
    pillar.lineTo(-0.56, -1.32);
    pillar.lineTo(-0.56, 1.32);
    pillar.lineTo(-0.92, 1.05);
    pillar.closePath();

    // Inner vertical accent slice
    const slice = new THREE.Shape();
    slice.moveTo(-0.44, -1.24);
    slice.lineTo(-0.18, -1.08);
    slice.lineTo(-0.18, 1.08);
    slice.lineTo(-0.44, 1.24);
    slice.closePath();

    // Upper angled wing
    const upper = new THREE.Shape();
    upper.moveTo(-0.1, 0.06);
    upper.lineTo(0.82, 0.96);
    upper.lineTo(1.18, 0.96);
    upper.lineTo(0.22, -0.02);
    upper.closePath();

    // Lower split leg
    const lower = new THREE.Shape();
    lower.moveTo(0.02, -0.14);
    lower.lineTo(1.06, -1.08);
    lower.lineTo(0.68, -1.08);
    lower.lineTo(-0.18, -0.26);
    lower.closePath();

    [pillar, slice, upper, lower].forEach((shape) => {
      const geo = new THREE.ExtrudeGeometry(shape, extrudeOpts);
      geo.translate(0, 0, -0.14);
      const mesh = new THREE.Mesh(geo, goldMat);
      group.add(mesh);
    });

    return group;
  }

  const rootRig = new THREE.Group();
  scene.add(rootRig);

  const emblem = buildKamaleEmblem();
  emblem.scale.setScalar(0.88);
  rootRig.add(emblem);

  /* Gyroscopic Orbital Rings */
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.024, 14, 96), brightGoldMat);
  ring1.rotation.set(Math.PI / 3.2, 0.3, 0);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.45, 0.015, 12, 96), obsidianMat);
  ring2.rotation.set(-Math.PI / 4, -0.45, 0);
  rootRig.add(ring1, ring2);

  /* Soft Gold Bokeh Starfield */
  function createGlowTexture() {
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255, 232, 178, 1)");
    g.addColorStop(0.45, "rgba(215, 176, 99, 0.45)");
    g.addColorStop(1, "rgba(215, 176, 99, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  const pCount = 95;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    const r = 2.6 + Math.random() * 3.8;
    const th = Math.random() * Math.PI * 2;
    const ph = (Math.random() - 0.5) * 3.2;
    pPos[i * 3] = Math.cos(th) * r;
    pPos[i * 3 + 1] = ph;
    pPos[i * 3 + 2] = Math.sin(th) * r;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  const dust = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({
      size: 0.16,
      map: createGlowTexture(),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
  );
  rootRig.add(dust);

  /* 5 Orbiting Discipline Artifacts */
  function makeVideoNode() {
    const g = new THREE.Group();
    const slate = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.78, 0.12), obsidianMat);
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.58), holoMat);
    screen.position.z = 0.065;
    const bar = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.16, 0.14), brightGoldMat);
    bar.position.y = 0.5;
    bar.rotation.z = 0.18;
    bar.position.x = -0.05;
    g.add(slate, screen, bar);
    return g;
  }

  function makeBrandNode() {
    const g = new THREE.Group();
    const frame = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.09, 10, 4), goldMat);
    frame.rotation.z = Math.PI / 4;
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.3, 0), ivoryMat);
    g.add(frame, core);
    return g;
  }

  function makeStudioNode() {
    const g = new THREE.Group();
    const coverL = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.86, 0.06), obsidianMat);
    coverL.position.set(-0.26, 0, 0.08);
    coverL.rotation.y = 0.35;
    const coverR = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.86, 0.06), obsidianMat);
    coverR.position.set(0.26, 0, 0.08);
    coverR.rotation.y = -0.35;
    const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.88, 12), goldMat);
    const pages = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.78, 0.08), ivoryMat);
    pages.position.z = 0.06;
    g.add(coverL, coverR, spine, pages);
    return g;
  }

  function makeGrowthNode() {
    const g = new THREE.Group();
    [0.38, 0.62, 0.92].forEach((h, idx) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.22, h, 0.22), idx === 2 ? brightGoldMat : goldMat);
      b.position.set((idx - 1) * 0.32, (h - 0.92) / 2, 0);
      g.add(b);
    });
    return g;
  }

  function makeFinanceNode() {
    const g = new THREE.Group();
    const shield = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.14, 0.92, 6), obsidianMat);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.04, 10, 6), brightGoldMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.22;
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), holoMat);
    gem.position.y = 0.05;
    g.add(shield, rim, gem);
    return g;
  }

  const NODES = [
    { title: "AI & Video Production", sub: "AI visual storytelling, Reels & YouTube edits", href: "services.html#creative", mesh: makeVideoNode() },
    { title: "Brand & Thumbnails", sub: "Distinctive logos, wordmarks & bold thumbnails", href: "services.html#creative", mesh: makeBrandNode() },
    { title: "Writing & Creative Studio", sub: "Content, lyrics, ghostwriting & story worlds", href: "studio.html", mesh: makeStudioNode() },
    { title: "Creator Growth Strategy", sub: "YouTube & Instagram guidance + execution systems", href: "services.html#guidance", mesh: makeGrowthNode() },
    { title: "Financial Services", sub: "Insurance & investment avenues — enquiries open", href: "services.html#financial", mesh: makeFinanceNode() }
  ];

  const orbitRing = new THREE.Group();
  rootRig.add(orbitRing);
  const pickables = [];
  const radius = 3.25;

  NODES.forEach((node, i) => {
    const pivot = new THREE.Group();
    const angle = (i / NODES.length) * Math.PI * 2;
    pivot.position.set(Math.sin(angle) * radius, Math.sin(i * 1.6) * 0.45, Math.cos(angle) * radius);
    pivot.add(node.mesh);
    pivot.userData = { idx: i, angle, s: 1 };
    orbitRing.add(pivot);
    node.pivot = pivot;

    node.mesh.traverse((child) => {
      if (child.isMesh) {
        child.layers.enable(1);
        child.userData.nodeIdx = i;
        pickables.push(child);
      }
    });
  });

  /* HUD & Pill Sync */
  const hudTitle = document.getElementById("hud-title");
  const hudSub = document.getElementById("hud-sub");
  const hudLink = document.getElementById("hud-link");
  const pillsWrap = document.getElementById("stage3d-pills");
  let selectedIdx = -1;
  let hoveredIdx = -1;

  function selectNode(idx) {
    selectedIdx = idx;
    if (pillsWrap) {
      pillsWrap.querySelectorAll(".stage3d-pill").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(+btn.dataset.node === idx));
      });
    }
    if (!hudTitle || !hudSub || !hudLink) return;
    if (idx >= 0 && NODES[idx]) {
      hudTitle.textContent = NODES[idx].title;
      hudSub.textContent = NODES[idx].sub;
      hudLink.href = NODES[idx].href;
      hudLink.textContent = "Open →";
    } else {
      hudTitle.textContent = "Kamale 3D Atelier";
      hudSub.textContent = "Drag to orbit · Select an orbiting node to explore";
      hudLink.href = "services.html";
      hudLink.textContent = "Explore →";
    }
  }

  pillsWrap?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-node]");
    if (btn) {
      selectNode(+btn.dataset.node);
      if (reduceMotion) renderFrame(0.016, 0);
    }
  });

  /* Raycasting & Drag Orbit */
  const raycaster = new THREE.Raycaster();
  raycaster.layers.set(1);
  const pointer = new THREE.Vector2();
  let pointerX = 0;
  let pointerY = 0;
  let dragYaw = 0;
  let dragPitch = 0;
  let dragging = false;
  let dragMoved = false;
  let lastClientX = 0;
  let lastClientY = 0;

  function setPointer(e) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.set(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    );
    pointerX = pointer.x;
    pointerY = pointer.y;
  }

  renderer.domElement.addEventListener("pointerdown", (e) => {
    dragging = true;
    dragMoved = false;
    lastClientX = e.clientX;
    lastClientY = e.clientY;
    setPointer(e);
  });

  window.addEventListener(
    "pointermove",
    (e) => {
      if (dragging) {
        const dx = e.clientX - lastClientX;
        const dy = e.clientY - lastClientY;
        if (Math.abs(dx) + Math.abs(dy) > 4) dragMoved = true;
        dragYaw += dx * 0.008;
        dragPitch = THREE.MathUtils.clamp(dragPitch + dy * 0.006, -0.45, 0.45);
        lastClientX = e.clientX;
        lastClientY = e.clientY;
        return;
      }
      if (!host.matches(":hover")) return;
      setPointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pickables, false);
      hoveredIdx = hits.length ? hits[0].object.userData.nodeIdx : -1;
    },
    { passive: true }
  );

  window.addEventListener("pointerup", (e) => {
    if (!dragging) return;
    dragging = false;
    if (!dragMoved && e.target === renderer.domElement) {
      setPointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pickables, false);
      if (hits.length) {
        const idx = hits[0].object.userData.nodeIdx;
        if (selectedIdx === idx) {
          location.href = NODES[idx].href;
        } else {
          selectNode(idx);
          if (reduceMotion) renderFrame(0.016, 0);
        }
      }
    }
  });

  host.addEventListener("pointerleave", () => {
    hoveredIdx = -1;
    pointerX = 0;
    pointerY = 0;
  });

  /* Resize & Visibility */
  let isVisible = true;
  function size() {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = w / h < 0.95 ? 12.6 : 10.6;
    camera.updateProjectionMatrix();
  }

  if (window.IntersectionObserver) {
    new IntersectionObserver((entries) => {
      isVisible = entries[0].isIntersecting;
    }).observe(host);
  }

  /* Animation Loop with THREE.Timer */
  const timer = new THREE.Timer();
  timer.connect(document);

  let rotY = 0;
  function renderFrame(dt, elapsed) {
    const smoothDt = Math.min(dt, 0.05);
    const scrollP = Math.min(1, scrollY / Math.max(1, innerHeight * 0.95));

    if (selectedIdx >= 0 && NODES[selectedIdx]) {
      const targetAngle = -NODES[selectedIdx].pivot.userData.angle;
      const diff = Math.atan2(Math.sin(targetAngle - rotY), Math.cos(targetAngle - rotY));
      rotY += diff * Math.min(1, smoothDt * 4.5);
    } else if (!reduceMotion) {
      rotY += smoothDt * 0.28;
    }

    orbitRing.rotation.y = rotY + dragYaw + scrollP * 1.1;
    rootRig.rotation.x = THREE.MathUtils.damp(rootRig.rotation.x, 0.14 + dragPitch + pointerY * 0.1, 6, smoothDt);
    rootRig.rotation.y = THREE.MathUtils.damp(rootRig.rotation.y, pointerX * 0.16, 6, smoothDt);

    emblem.rotation.y = reduceMotion ? 0.25 : Math.sin(elapsed * 0.55) * 0.35 + dragYaw * 0.5;
    ring1.rotation.z = reduceMotion ? 0 : elapsed * 0.24;
    ring2.rotation.z = reduceMotion ? 0 : -elapsed * 0.18;
    dust.rotation.y = reduceMotion ? 0 : elapsed * 0.05;

    NODES.forEach((node, i) => {
      const active = selectedIdx === i || hoveredIdx === i;
      const d = node.pivot.userData;
      d.s = reduceMotion ? (active ? 1.25 : 1) : THREE.MathUtils.damp(d.s, active ? 1.28 : 1, 9, smoothDt);
      node.pivot.scale.setScalar(d.s);
      node.pivot.rotation.y = -orbitRing.rotation.y;
      if (!reduceMotion) node.mesh.rotation.y += active ? smoothDt * 1.5 : smoothDt * 0.45;
    });

    renderer.render(scene, camera);
  }

  function animate() {
    if (!isVisible || document.hidden) return;
    timer.update();
    renderFrame(timer.getDelta(), timer.getElapsed());
  }

  size();
  addEventListener("resize", () => {
    size();
    if (reduceMotion) renderFrame(0.016, 0);
  });

  if (reduceMotion) {
    renderFrame(0.016, 0);
    addEventListener("scroll", () => renderFrame(0.016, 0), { passive: true });
  } else {
    renderer.setAnimationLoop(animate);
  }
})();
