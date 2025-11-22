import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

let plane, mixer;
const clock = new THREE.Clock(); 
const mouse = new THREE.Vector2(); 

const container = document.getElementById('container3D'); 

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true
});
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setAnimationLoop(animate); 
container.appendChild(renderer.domElement);

camera.position.set(0, 1, 5);

// Luz
const light = new THREE.AmbientLight(0x404040);
scene.add(light);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 5, 5);
scene.add(directionalLight);


window.addEventListener('mousemove', onMouseMove, false);

function onMouseMove(event) {
    
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = - (event.clientY / window.innerHeight) * 2 + 1;
}

const loaderGLTF = new GLTFLoader();

loaderGLTF.load('stylized_ww1_plane.glb', 
    function(gltf) {
        console.log('Modelo cargado exitosamente');
        plane = gltf.scene;
        plane.scale.set(3, 3, 3);
        plane.position.set(0, 0, 0);
        scene.add(plane);

        if(gltf.animations.length > 0) { 
            mixer = new THREE.AnimationMixer(plane);
            mixer.clipAction(gltf.animations[0]).play();
        }
    },
    function(xhr) {
        console.log((xhr.loaded / xhr.total * 100) + '% cargado');
    },
    function(error) {
        console.error('Error al cargar el modelo:', error);
    }
);

function animate() {
    if(mixer) mixer.update(clock.getDelta());
    if(plane) {
        const targetX = mouse.x * 5; 
        const targetY = mouse.y * 3;
        plane.position.x += (targetX - plane.position.x) * 0.05;
        plane.position.y += (targetY - plane.position.y) * 0.05;
        plane.rotation.z = -targetX * 0.1;
        plane.rotation.x = targetY * 0.1;
    }
    
    renderer.render(scene, camera);
}
