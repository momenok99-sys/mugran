import {
  ACESFilmicToneMapping, AnimationMixer, Group, PerspectiveCamera, PMREMGenerator, Scene,
  SRGBColorSpace, WebGLRenderer,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export const aboutGlassUrl = '/models/mugran-glass-transparent.glb';

export async function mountAboutGlass(wrapper, signal, onLost) {
  const response = await fetch(aboutGlassUrl, { signal });
  if (!response.ok) throw new Error('The glass logo could not be loaded.');
  const model = await new GLTFLoader().parseAsync(await response.arrayBuffer(), '');
  const geometries = new Set();
  const materials = new Set();
  model.scene.traverse(object => {
    if (!object.isMesh) return;
    geometries.add(object.geometry);
    (Array.isArray(object.material) ? object.material : [object.material]).forEach(material => materials.add(material));
  });
  function disposeModel() {
    geometries.forEach(geometry => geometry.dispose());
    materials.forEach(material => material.dispose());
  }
  if (signal.aborted) {
    disposeModel();
    return;
  }

  let renderer;
  let environment;
  try {
    renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    const room = new RoomEnvironment();
    const pmrem = new PMREMGenerator(renderer);
    try {
      environment = pmrem.fromScene(room, .04);
    } finally {
      room.dispose();
      pmrem.dispose();
    }
  } catch (error) {
    renderer?.dispose();
    disposeModel();
    throw error;
  }

  const scene = new Scene();
  scene.environment = environment.texture;
  const pivot = new Group();
  pivot.add(model.scene);
  scene.add(pivot);
  const camera = new PerspectiveCamera(34, 1, .1, 50);
  const mixer = new AnimationMixer(model.scene);
  const clip = model.animations[0];
  if (clip) mixer.clipAction(clip).play();

  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  wrapper.append(canvas);
  let onscreen = false;
  let running = false;
  let disposed = false;
  let previous;
  let targetX = 0;
  let targetY = 0;

  function render(time) {
    const elapsed = previous === undefined ? 0 : Math.min((time - previous) / 1000, .05);
    previous = time;
    mixer.update(elapsed);
    const blend = 1 - Math.exp(-elapsed * 5);
    pivot.rotation.x += (targetX - pivot.rotation.x) * blend;
    pivot.rotation.y += (targetY - pivot.rotation.y) * blend;
    renderer.render(scene, camera);
  }
  function updatePlayback() {
    const active = onscreen && document.visibilityState === 'visible' && !disposed;
    if (active === running) return;
    running = active;
    previous = undefined;
    renderer.setAnimationLoop(active ? render : null);
  }
  function fit() {
    const { width, height } = wrapper.getBoundingClientRect();
    if (!width || !height || disposed) return;
    camera.aspect = width / height;
    camera.position.set(0, .12, Math.max(5, 5 / camera.aspect));
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    renderer.render(scene, camera);
  }
  function pointer(event) {
    if (event.pointerType === 'touch') return;
    const rect = wrapper.getBoundingClientRect();
    targetX = ((event.clientY - rect.top) / rect.height - .5) * .22;
    targetY = ((event.clientX - rect.left) / rect.width - .5) * .3;
  }
  function resetPointer() { targetX = targetY = 0; }

  const visibility = new IntersectionObserver(([entry]) => {
    onscreen = entry.intersectionRatio >= .08;
    updatePlayback();
  }, { threshold: .08 });
  const size = new ResizeObserver(fit);
  visibility.observe(wrapper);
  size.observe(wrapper);
  document.addEventListener('visibilitychange', updatePlayback);
  wrapper.addEventListener('pointermove', pointer, { passive: true });
  wrapper.addEventListener('pointerleave', resetPointer);
  canvas.addEventListener('webglcontextlost', onLost);
  fit();

  return () => {
    disposed = true;
    renderer.setAnimationLoop(null);
    visibility.disconnect();
    size.disconnect();
    document.removeEventListener('visibilitychange', updatePlayback);
    wrapper.removeEventListener('pointermove', pointer);
    wrapper.removeEventListener('pointerleave', resetPointer);
    canvas.removeEventListener('webglcontextlost', onLost);
    mixer.stopAllAction();
    mixer.uncacheRoot(model.scene);
    disposeModel();
    environment.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };
}
