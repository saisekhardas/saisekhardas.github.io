// 3D dotted globe for the achievements section: land dots, glowing pins on each city,
// and light arcs flying out from home (Bhubaneswar). Drag to spin; focus(i) turns to a city.
import * as THREE from 'three';
import landDots from './globe-dots.js';

const toVec = (lat, lon, r = 1) => {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
};

function dotTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = '#fff';
  g.beginPath(); g.arc(32, 32, 28, 0, Math.PI * 2); g.fill();
  return new THREE.CanvasTexture(c);
}

export function initGlobe(canvas, labelsEl, places) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch (e) {
    return { focus() {}, release() {} };
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 4.6);

  const tilt = new THREE.Group();
  const spin = new THREE.Group();
  tilt.add(spin);
  scene.add(tilt);

  // dark core hides the dots on the far side
  spin.add(new THREE.Mesh(new THREE.SphereGeometry(0.985, 64, 64), new THREE.MeshBasicMaterial({ color: 0x0c0c0c })));

  // atmosphere glow around the edge
  const atmo = new THREE.Mesh(
    new THREE.SphereGeometry(1.16, 64, 64),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
      vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: 'varying vec3 vN; void main(){ float i = pow(clamp(-dot(vN, vec3(0.0,0.0,1.0)) * 1.9, 0.0, 1.0), 2.4); gl_FragColor = vec4(0.91, 0.39, 0.66, 1.0) * i * 0.5; }',
    }),
  );
  scene.add(atmo);

  // land dots
  const pos = new Float32Array((landDots.length / 2) * 3);
  for (let i = 0; i < landDots.length; i += 2) {
    const v = toVec(landDots[i] / 10, landDots[i + 1] / 10, 1);
    pos.set([v.x, v.y, v.z], (i / 2) * 3);
  }
  const dotGeo = new THREE.BufferGeometry();
  dotGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  spin.add(new THREE.Points(dotGeo, new THREE.PointsMaterial({
    size: 0.022, map: dotTexture(), transparent: true, alphaTest: 0.4, color: 0x8a8578, sizeAttenuation: true,
  })));

  // pins: a bright dot, a light beam and a pulsing ring
  const yellow = new THREE.Color('#ff9a45');
  const home = places.find((p) => p.home) || places[0];
  const homeV = toVec(home.lat, home.lon, 1);
  const pins = places.map((p, i) => {
    const v = toVec(p.lat, p.lon, 1);
    const n = v.clone().normalize();
    const g = new THREE.Group();
    g.position.copy(v);
    g.lookAt(v.clone().multiplyScalar(2));
    const dot = new THREE.Mesh(new THREE.CircleGeometry(p.home ? 0.026 : 0.02, 24), new THREE.MeshBasicMaterial({ color: p.home ? 0xffffff : yellow }));
    dot.position.z = 0.002;
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.03, 0.038, 40), new THREE.MeshBasicMaterial({ color: yellow, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
    ring.position.z = 0.003;
    const beamH = p.home ? 0.28 : 0.18;
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.004, 0.004, beamH, 8, 1, true),
      new THREE.MeshBasicMaterial({ color: yellow, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false }),
    );
    beam.rotation.x = Math.PI / 2;
    beam.position.z = beamH / 2;
    g.add(dot, ring, beam);
    spin.add(g);
    return { g, ring, n, top: v.clone().add(n.clone().multiplyScalar(beamH)), phase: i * 0.7 };
  });

  // arcs from home to each city, with a light pulse travelling along
  const arcMats = [];
  places.forEach((p, i) => {
    if (p === home) return;
    const end = toVec(p.lat, p.lon, 1);
    const dist = homeV.distanceTo(end);
    const mid = homeV.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(1 + Math.max(dist * 0.32, 0.05));
    const curve = new THREE.QuadraticBezierCurve3(homeV, mid, end);
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uOffset: { value: i * 0.23 } },
      vertexShader: 'varying float vU; void main(){ vU = uv.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: `uniform float uTime; uniform float uOffset; varying float vU;
        void main(){
          float t = fract(uTime * 0.28 + uOffset) * 1.4 - 0.2;
          float head = smoothstep(0.22, 0.0, t - vU) * step(vU, t);
          float a = 0.18 + head * 0.95;
          gl_FragColor = vec4(mix(mix(vec3(1.0,0.6,0.27), vec3(0.91,0.39,0.66), vU), vec3(1.0), head * 0.5), a);
        }`,
    });
    arcMats.push(mat);
    spin.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 64, dist < 0.1 ? 0.0035 : 0.0055, 6, false), mat));
  });

  // HTML labels that follow the pins
  labelsEl.innerHTML = places.map((p) =>
    `<span class="globe__label${p.home ? ' is-home' : ''}${p.label ? ` is-${p.label}` : ''}"><b>${p.city}</b>${p.home ? '<i>Based here</i>' : ''}</span>`).join('');
  const labels = [...labelsEl.children];

  // --- sizing
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  // --- rotation: auto-spin, drag, and focus on a city
  let rotY = Math.atan2(-homeV.x, homeV.z), rotX = 0.32, vel = 0;
  let target = null, dragging = false, lastX = 0, lastY = 0;
  canvas.addEventListener('pointerdown', (e) => { dragging = true; target = null; lastX = e.clientX; lastY = e.clientY; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    vel = (e.clientX - lastX) * 0.006;
    rotY += vel;
    rotX = THREE.MathUtils.clamp(rotX + (e.clientY - lastY) * 0.004, -0.6, 0.9);
    lastX = e.clientX; lastY = e.clientY;
  });
  const stop = () => { dragging = false; };
  canvas.addEventListener('pointerup', stop);
  canvas.addEventListener('pointercancel', stop);

  let visible = false;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }, { rootMargin: '100px' }).observe(canvas);

  const clock = new THREE.Clock();
  const tmp = new THREE.Vector3(), camDir = new THREE.Vector3();
  function tick() {
    requestAnimationFrame(tick);
    if (!visible) { clock.getDelta(); return; }
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    if (target) {
      // shortest way round to the city
      let d = target.y - rotY;
      d = Math.atan2(Math.sin(d), Math.cos(d));
      rotY += d * 0.07;
      rotX += (target.x - rotX) * 0.07;
    } else if (!dragging) {
      rotY += (reduce ? 0 : 0.12) * dt + vel;
      vel *= 0.94;
    }
    spin.rotation.y = rotY;
    tilt.rotation.x = rotX;

    arcMats.forEach((m) => { m.uniforms.uTime.value = t; });
    pins.forEach((p) => {
      const k = (t * 0.9 + p.phase) % 1;
      p.ring.scale.setScalar(1 + k * 2.2);
      p.ring.material.opacity = 1 - k;
    });

    // place labels; hide the ones on the far side
    camDir.copy(camera.position).normalize();
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const shown = [];
    pins.forEach((p, i) => {
      tmp.copy(p.top).applyMatrix4(spin.matrixWorld);
      const facing = tmp.clone().normalize().dot(camDir);
      tmp.project(camera);
      const el = labels[i];
      el.style.transform = `translate(${((tmp.x + 1) / 2) * w}px, ${((1 - tmp.y) / 2) * h}px)`;
      const op = facing > 0.45 ? Math.min(1, (facing - 0.45) * 5) : 0;
      el.style.opacity = op;
      if (op > 0) shown.push(i);
    });
    // close cities can collide on screen: the focused city wins, then home, then list order
    const rank = (i) => (labels[i].classList.contains('is-focus') ? 0 : places[i].home ? 1 : 2 + i);
    const placed = [];
    shown.sort((a, b) => rank(a) - rank(b)).forEach((i) => {
      const r = labels[i].firstElementChild.getBoundingClientRect();
      if (placed.some((q) => r.left < q.right + 4 && q.left < r.right + 4 && r.top < q.bottom + 2 && q.top < r.bottom + 2)) labels[i].style.opacity = 0;
      else placed.push(r);
    });

    renderer.render(scene, camera);
  }
  tick();

  return {
    // turn the globe so city i faces the viewer
    focus(i) {
      const v = toVec(places[i].lat, places[i].lon, 1);
      target = { y: Math.atan2(-v.x, v.z), x: THREE.MathUtils.clamp((places[i].lat * Math.PI) / 180 * 0.85, -0.6, 0.9) };
      labels.forEach((l, j) => l.classList.toggle('is-focus', j === i));
    },
    release() { target = null; labels.forEach((l) => l.classList.remove('is-focus')); },
  };
}
