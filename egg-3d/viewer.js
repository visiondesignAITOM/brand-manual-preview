const scene = document.querySelector('#scene');
const poster = scene.querySelector('.poster');
const status = document.querySelector('#viewer-status');
const start = document.querySelector('#start');
const reset = document.querySelector('#reset');

const front = {
  orbit: '7deg 95.3497408131121deg 6.760724738846902m',
  radius: '6.760724738846902m',
  fov: '37.57663061151084deg',
  target: '0.020697755237215731m 1.6326292189326193m 0.027125361780429291m',
};
// Magnification relative to the approved front camera. Keep the camera distance
// fixed, so zoom changes the field of view without changing perspective.
const zoom = { min: 0.8, max: 1.15 };
const frontHalfFov = parseFloat(front.fov) * Math.PI / 360;
const fovAtZoom = scale => (Math.atan(Math.tan(frontHalfFov) / scale) * 360 / Math.PI) + 'deg';

const settings = {
  alt: '鐵蛋哥可旋轉的 3D 模型',
  'camera-controls': '',
  'disable-pan': '',
  'touch-action': 'pan-y',
  'interaction-prompt': 'none',
  'min-field-of-view': fovAtZoom(zoom.max),
  'max-field-of-view': fovAtZoom(zoom.min),
  'min-camera-orbit': 'auto 0deg ' + front.radius,
  'max-camera-orbit': 'auto 180deg ' + front.radius,
  'camera-orbit': front.orbit,
  'camera-target': front.target,
  'field-of-view': front.fov,
  'shadow-intensity': '0.6',
  'shadow-softness': '0.8',
  'environment-image': './assets/studio.hdr',
};
const touch = matchMedia('(pointer: coarse)');
let viewer;
let attempt = 0;

async function returnToFront() {
  const current = viewer;
  if (!current) return;

  // Pointer gestures update the live orbit without changing the declared values.
  // Reapply the pose even when the current attributes already describe the front.
  current.cameraOrbit = current.cameraOrbit === front.orbit ? ' ' + front.orbit : front.orbit;
  current.fieldOfView = current.fieldOfView === front.fov ? ' ' + front.fov : front.fov;
  current.cameraTarget = front.target;
  await current.updateComplete;
  if (current === viewer) current.jumpCameraToGoal();
}

function fail() {
  scene.classList.remove('is-ready');
  scene.setAttribute('aria-busy', 'false');
  if (viewer) viewer.remove();
  viewer = null;
  poster.hidden = false;
  reset.hidden = true;
  start.hidden = false;
  start.disabled = false;
  start.textContent = '重新載入 3D';
  status.textContent = '3D 無法載入，仍可查看公仔預覽。';
}

async function showModel() {
  const restoreFocus = document.activeElement === start;
  scene.setAttribute('aria-busy', 'true');
  start.hidden = true;
  status.textContent = '3D 模型載入中…';
  attempt += 1;

  try {
    const renderer = new URL('./assets/model-viewer.min.js', document.baseURI);
    if (attempt > 1) renderer.searchParams.set('retry', attempt);
    if (!customElements.get('model-viewer')) await import(renderer.href);
    if (!window.WebGL2RenderingContext) throw new Error('WebGL 2 unavailable');

    viewer = document.createElement('model-viewer');
    for (const [name, value] of Object.entries(settings)) viewer.setAttribute(name, value);
    viewer.addEventListener('error', fail, { once: true });
    viewer.addEventListener('load', async () => {
      const loadedViewer = viewer;
      await returnToFront();
      if (viewer !== loadedViewer) return;
      scene.classList.add('is-ready');
      scene.setAttribute('aria-busy', 'false');
      poster.hidden = true;
      start.hidden = true;
      reset.hidden = false;
      status.textContent = touch.matches ? '滑動旋轉，雙指縮放' : '拖曳旋轉，滾輪縮放';
      if (restoreFocus && document.activeElement === document.body) reset.focus({preventScroll:true});
    }, { once: true });

    const model = new URL('./assets/iron-egg.glb', document.baseURI);
    if (attempt > 1) model.searchParams.set('retry', attempt);
    viewer.src = model.href;
    scene.append(viewer);
  } catch {
    fail();
  }
}

if (location.protocol === 'file:') {
  start.disabled = true;
  status.textContent = '請透過網站開啟以旋轉模型。';
} else {
  start.addEventListener('click', showModel);
  reset.addEventListener('click', returnToFront);
  showModel();  // 一進頁面就自動載入，不用先按按鈕
}
