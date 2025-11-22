import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const scene = new THREE.Scene();
const banner = document.getElementById("threejs");
const camera = new THREE.PerspectiveCamera(75, banner.clientWidth / banner.clientHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(banner.clientWidth, banner.clientHeight);
renderer.setAnimationLoop(animate);
banner.appendChild(renderer.domElement);

camera.position.set(10, 20, 40);


const loader = new THREE.TextureLoader();
const textures = {
  Mercurio: loader.load("mercurio.jpg"),
  Venus: loader.load("venus.jpg"),
  Tierra: loader.load("tierra.jpg"),
  Marte: loader.load("marte.jpg"),
  Júpiter: loader.load("jupiter.jpg"),
  Saturno: loader.load("saturno.jpg"),
  Urano: loader.load("urano.jpg"),
  Neptuno: loader.load("neptuno.jpg"),
  Sol: loader.load("sol.jpg")
};


scene.add(new THREE.AmbientLight(0xffffff, 1));

const sunLight = new THREE.PointLight(0xffffff, 4, 500);
scene.add(sunLight);


const sunGeo = new THREE.SphereGeometry(4, 32, 32);
const sunMat = new THREE.MeshBasicMaterial({ map: textures["Sol"] });
const sun = new THREE.Mesh(sunGeo, sunMat);
scene.add(sun);


const planetData = [
  { name: 'Mercurio', size: 0.6, distance: 10, speed: 0.04 },
  { name: 'Venus', size: 0.8, distance: 14, speed: 0.03 },
  { name: 'Tierra', size: 1, distance: 18, speed: 0.025 },
  { name: 'Marte', size: 0.9, distance: 22, speed: 0.02 },
  { name: 'Júpiter', size: 2.2, distance: 28, speed: 0.015 },
  { name: 'Saturno', size: 2, distance: 35, speed: 0.012 },
  { name: 'Neptuno', size: 1.5, distance: 42, speed: 0.01 },
  { name: 'Urano', size: 1.3, distance: 48, speed: 0.008 }
];


const planetas = [];

planetData.forEach(data => {
  const geo = new THREE.SphereGeometry(data.size, 32, 32);

  const mat = new THREE.MeshStandardMaterial({
    map: textures[data.name]
  });

  const planet = new THREE.Mesh(geo, mat);
  scene.add(planet);

  planetas.push({
    ...data,
    mesh: planet,
    angle: Math.random() * Math.PI * 2
  });
});

// Luna
const moonGeo = new THREE.SphereGeometry(0.3, 16, 16);
const moonMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
const moon = new THREE.Mesh(moonGeo, moonMat);
scene.add(moon);

let moonAngle = 0;


function crearEstrellas(cantidad) {
  const estrellas = new THREE.Group();
  const rango = 200;

  for (let i = 0; i < cantidad; i++) {
    const geo = new THREE.SphereGeometry(0.08, 6, 6);
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const estrella = new THREE.Mesh(geo, mat);

    let x = (Math.random() - 0.5) * rango;
    let y = (Math.random() - 0.5) * rango;
    let z = (Math.random() - 0.5) * rango;

    if (Math.abs(x) < 25 && Math.abs(z) < 25) continue;

    estrella.position.set(x, y, z);
    estrellas.add(estrella);
  }

  scene.add(estrellas);
}

crearEstrellas(40);

const controls = new OrbitControls(camera, renderer.domElement);

function animate() {
  planetas.forEach(p => {
    p.angle += p.speed;
    p.mesh.position.x = Math.cos(p.angle) * p.distance;
    p.mesh.position.z = Math.sin(p.angle) * p.distance;
    p.mesh.rotation.y += 0.01;
  });

  
  const tierra = planetas.find(p => p.name === "Tierra");
  if (tierra) {
    moonAngle += 0.08;
    const radioLuna = 2.2;

    moon.position.x = tierra.mesh.position.x + Math.cos(moonAngle) * radioLuna;
    moon.position.z = tierra.mesh.position.z + Math.sin(moonAngle) * radioLuna;
    moon.position.y = tierra.mesh.position.y + 0.2;
  }

  controls.update();
  renderer.render(scene, camera);
}
