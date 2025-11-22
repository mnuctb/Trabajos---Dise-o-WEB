import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
const scene = new THREE.Scene();
const card = document.getElementById("scene1")
const camera = new THREE.PerspectiveCamera( 75, card.clientWidth / card.clientHeight, 0.1, 1000 );
const renderer = new THREE.WebGLRenderer();
renderer.setSize( card.clientWidth, card.clientHeight );
renderer.setAnimationLoop( animate );
card.appendChild( renderer.domElement );

const loader = new THREE.TextureLoader();
const textura = loader.load('tierra.jpg'); 

const geometry = new THREE.SphereGeometry(1, 32, 32);
const material = new THREE.MeshStandardMaterial({ map: textura });
const sphere = new THREE.Mesh(geometry, material);
scene.add(sphere);

const light = new THREE.PointLight(0xffffff, 15);
light.position.set(5, 5, 5);
scene.add(light);

camera.position.z = 3;

function animate() {
  sphere.rotation.y += 0.001;
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}
animate();


