import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

let ojo, mixer;
const clock = new THREE.Clock();

const container = document.getElementById('container3D');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  container.clientWidth / container.clientHeight,
  0.1,
  1000
);

camera.position.set(0, 0, 3.5);

const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
renderer.setSize(container.clientWidth, container.clientHeight);
container.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff, 0.6));
scene.add(new THREE.DirectionalLight(0xffffff, 1));

const loaderGLTF = new GLTFLoader();
loaderGLTF.load('my_model_of_eye.glb', (gltf) => {
  ojo = gltf.scene;
  ojo.scale.set(2.5, 2.5, 2.5);
  ojo.position.set(0, 0, 0);
  scene.add(ojo);
});

const mouse = new THREE.Vector2();

document.addEventListener('mousemove', (e) => {
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
});

function animate() {
  requestAnimationFrame(animate);

  if (ojo) {
    const maxRotationX = 0.1;
    const maxRotationY = 0.08;

    ojo.rotation.x = -mouse.y * maxRotationX;
    ojo.rotation.y = mouse.x * maxRotationY;
  }

  renderer.render(scene, camera);
}

animate();
