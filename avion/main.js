import * as THREE from 'three';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';

function crearEscena (canvasID, rutamodelo){

const canvas = document.getElementById(canvasID);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000 );
const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias:true
});
renderer.setSize( canvas.clientWidth, canvas.clientHeight);
camera.position.set(0, 1.5, 3);

//luz
const light = new THREE.AmbientLight( 0x404040 ); // soft white light
scene.add( light );

const directionalLight = new THREE.DirectionalLight( 0xffffff, 0.5 );
scene.add( directionalLight );

const loaderFBX = new FBXLoader();

loaderFBX.load (rutamodelo, function(object){
    object.scale.set(0.01,0.01,0.01)
    object.position.set(0,1,0)
    scene.add(object)
})


function animate(){
    requestAnimationFrame(animate)
    renderer.render(scene, camera);
}

animate();
}
crearEscena('canvas-estacion1','planeta.FBX');
crearEscena('canvas-estacion2','planeta.FBX');