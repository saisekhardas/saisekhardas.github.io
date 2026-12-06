// Hero 3D scene: your tool logos orbit behind you as glossy 3D app-icon tiles.
// Move the mouse to tilt the orbit, drag to spin it, hover a tile to flip it.
import * as THREE from 'three';
import { orbitTools, makeLogoCanvas } from './logos.js';

export async function initHero3D(canvas, hero) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) {
    return { setScroll() {}, setIntro() {} }; // no WebGL: the page still works without the 3D layer
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 10);

  // --- Lights
  scene.add(new THREE.AmbientLight(0xffffff, 1.1));
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(3, 5, 6);
  scene.add(key);
  const warm = new THREE.PointLight(0xff7a6b, 30, 20);
  warm.position.set(0, -1, 2);
  scene.add(warm);
  const rim = new THREE.DirectionalLight(0x88aaff, 1.2);
  rim.position.set(-5, 2, -4);
  scene.add(rim);

  const world = new THREE.Group();
  scene.add(world);
  const ring = new THREE.Group();
  ring.rotation.x = 0.2;
  ring.rotation.z = -0.1;
  world.add(ring);

  // --- Tile geometry: a rounded square, extruded with a soft bevel
  const S = 1, R = 0.22, D = 0.16;
  const shape = new THREE.Shape();
  shape.moveTo(-S / 2 + R, -S / 2);
  shape.lineTo(S / 2 - R, -S / 2);
  shape.quadraticCurveTo(S / 2, -S / 2, S / 2, -S / 2 + R);
  shape.lineTo(S / 2, S / 2 - R);
  shape.quadraticCurveTo(S / 2, S / 2, S / 2 - R, S / 2);
  shape.lineTo(-S / 2 + R, S / 2);
  shape.quadraticCurveTo(-S / 2, S / 2, -S / 2, S / 2 - R);
  shape.lineTo(-S / 2, -S / 2 + R);
  shape.quadraticCurveTo(-S / 2, -S / 2, -S / 2 + R, -S / 2);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: D, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.035, bevelSegments: 4, curveSegments: 16 });
  geo.translate(0, 0, -D / 2);

  // load the real app icons, then build one tile per tool
  const canvases = await Promise.all(orbitTools.map((tool) => makeLogoCanvas(tool)));

  const tiles = orbitTools.map((tool, i) => {
    const tex = new THREE.CanvasTexture(canvases[i]);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    tex.offset.set(0.5, 0.5); // shape spans -0.5..0.5, texture wants 0..1
    const face = new THREE.MeshStandardMaterial({ map: tex, metalness: 0.05, roughness: 0.35, transparent: true });
    // sides take the brand colour, a little darker, so each tile reads as one solid object
    const side = new THREE.MeshStandardMaterial({ color: new THREE.Color(tool.bg).multiplyScalar(0.55).lerp(new THREE.Color(0x3a2f3d), 0.3), metalness: 0.6, roughness: 0.3, transparent: true });
    const mesh = new THREE.Mesh(geo, [face, side]);
    mesh.userData = {
      base: (i / orbitTools.length) * Math.PI * 2,
      bob: Math.random() * Math.PI * 2,
      spin: 0, spinTarget: 0, scale: 1, name: tool.name,
    };
    ring.add(mesh);
    return mesh;
  });

  // --- Particles
  const COUNT = 380;
  const pos = new Float32Array(COUNT * 3);
  const col = new Float32Array(COUNT * 3);
  const yellow = new THREE.Color('#ff9a45'), white = new THREE.Color('#e864a8'); // warm orange + pink sparks
  for (let i = 0; i < COUNT; i++) {
    pos.set([(Math.random() - 0.5) * 22, (Math.random() - 0.5) * 12, (Math.random() - 0.5) * 10 - 2], i * 3);
    const c = Math.random() < 0.35 ? yellow : white;
    col.set([c.r, c.g, c.b], i * 3);
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const pMat = new THREE.PointsMaterial({ size: 0.035, vertexColors: true, transparent: true, opacity: 0.7, depthWrite: false });
  const points = new THREE.Points(pGeo, pMat);
  scene.add(points);

  // --- Sizing
  let radiusX = 4.6, radiusZ = 2.4, tileScale = 1;
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const mobile = w < 760;
    radiusX = mobile ? 2.1 : Math.min(5.2, 3.1 * camera.aspect);
    radiusZ = mobile ? 1.5 : 2.5;
    ring.position.y = mobile ? 0.9 : 0.1;
    tileScale = mobile ? 0.7 : 1;
  }
  resize();
  window.addEventListener('resize', resize);

  // --- Interaction: tilt with mouse, drag to spin, hover to flip
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  const ndc = new THREE.Vector2(-9, -9);
  const ray = new THREE.Raycaster();
  let hovered = null;
  let orbit = 0, velocity = 0, dragging = false, lastX = 0;

  window.addEventListener('pointermove', (e) => {
    mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    if (dragging) {
      velocity = (e.clientX - lastX) * 0.004;
      lastX = e.clientX;
    }
  });
  hero.addEventListener('pointerdown', (e) => {
    if (e.target.closest('a, button')) return;
    dragging = true; lastX = e.clientX; hero.classList.add('is-dragging');
  });
  window.addEventListener('pointerup', () => { dragging = false; hero.classList.remove('is-dragging'); });

  let scroll = 0, intro = 0, visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);

  const clock = new THREE.Clock();
  const tmp = new THREE.Vector3();
  function tick() {
    requestAnimationFrame(tick);
    if (!visible) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;

    // orbit speed = gentle auto-rotation + drag momentum
    orbit += (reduce ? 0 : 0.14) * dt + velocity;
    velocity *= dragging ? 0.6 : 0.95;

    // hover test
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(tiles, false)[0];
    const now = hit ? hit.object : null;
    if (now !== hovered) {
      if (now) now.userData.spinTarget += Math.PI * 2;
      hovered = now;
      hero.dataset.tool = now ? now.userData.name : '';
    }

    const spread = 1 + scroll * 0.9;
    tiles.forEach((m) => {
      const u = m.userData;
      const a = u.base + orbit;
      m.position.set(
        Math.cos(a) * radiusX * spread * (0.4 + 0.6 * intro),
        Math.sin(a * 2 + u.bob) * 0.3 + Math.sin(t * 1.2 + u.bob) * 0.1,
        Math.sin(a) * radiusZ * spread,
      );
      m.getWorldPosition(tmp);
      m.lookAt(camera.position.x, tmp.y, camera.position.z);
      u.spin += (u.spinTarget - u.spin) * 0.08;
      m.rotateY(u.spin + Math.sin(t * 0.8 + u.bob) * 0.35);
      m.rotateX(Math.sin(t * 0.6 + u.bob) * 0.2);

      const depth = (Math.sin(a) + 1) / 2; // 0 back → 1 front
      const target = (0.75 + depth * 0.45) * (m === hovered ? 1.3 : 1) * tileScale;
      u.scale += (target - u.scale) * 0.12;
      m.scale.setScalar(u.scale);
      const op = (0.35 + depth * 0.65) * intro * (1 - scroll * 0.85);
      m.material[0].opacity = op;
      m.material[1].opacity = op;
      m.renderOrder = Math.round(depth * 100);
    });

    world.rotation.y = mouse.x * 0.25;
    world.rotation.x = mouse.y * 0.12;
    world.position.y = scroll * 1.5;
    points.rotation.y = t * 0.02 + mouse.x * 0.1;
    points.position.y = -scroll * 2;
    pMat.opacity = 0.7 * intro;

    renderer.render(scene, camera);
  }
  tick();

  return {
    setScroll(v) { scroll = v; },
    setIntro(v) { intro = v; },
  };
}
