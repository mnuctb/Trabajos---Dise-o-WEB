import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.132.2/build/three.module.js';

// Configuración básica de Three.js
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('three-container').appendChild(renderer.domElement);

// Crear partículas "psicodelicas"
const particleCount = 3000;
const particles = new THREE.BufferGeometry();
const positions = new Float32Array(particleCount * 3);
const colors = new Float32Array(particleCount * 3);

for (let i = 0; i < particleCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 200;
    positions[i + 1] = (Math.random() - 0.5) * 200;
    positions[i + 2] = (Math.random() - 0.5) * 200;

    const colorChoice = Math.random();
    if (colorChoice < 0.33) {
        colors[i] = 1.0;
        colors[i + 1] = 0.2;
        colors[i + 2] = 0.8;
    } else if (colorChoice < 0.66) {
        colors[i] = 0.0;
        colors[i + 1] = 1.0;
        colors[i + 2] = 1.0;
    } else {
        colors[i] = 0.6;
        colors[i + 1] = 0.0;
        colors[i + 2] = 1.0;
    }
}

particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
particles.setAttribute('color', new THREE.BufferAttribute(colors, 3));

const particleMaterial = new THREE.PointsMaterial({
    size: 0.2,
    vertexColors: true,
    transparent: true,
    opacity: 0.6
});

const particleSystem = new THREE.Points(particles, particleMaterial);
scene.add(particleSystem);

// formas geométricas
const geometries = [
    new THREE.TorusGeometry(10, 3, 16, 100),
    new THREE.OctahedronGeometry(5, 0),
    new THREE.IcosahedronGeometry(6, 0)
];

const materials = [
    new THREE.MeshBasicMaterial({ color: 0xff1493, wireframe: true }),
    new THREE.MeshBasicMaterial({ color: 0x00ffff, wireframe: true }),
    new THREE.MeshBasicMaterial({ color: 0x9932cc, wireframe: true })
];

const meshes = [];
for (let i = 0; i < geometries.length; i++) {
    const mesh = new THREE.Mesh(geometries[i], materials[i]);
    mesh.position.x = (Math.random() - 0.5) * 50;
    mesh.position.y = (Math.random() - 0.5) * 50;
    mesh.position.z = (Math.random() - 0.5) * 50;
    scene.add(mesh);
    meshes.push(mesh);
}

camera.position.z = 25;

// Animación
function animate() {
    requestAnimationFrame(animate);

    particleSystem.rotation.x += 0.0005;
    particleSystem.rotation.y += 0.001;

    meshes.forEach((mesh, index) => {
        mesh.rotation.x += 0.005 * (index + 1);
        mesh.rotation.y += 0.005 * (index + 1);
        
        mesh.position.y = Math.sin(Date.now() * 0.0005 + index) * 3;
    });

    renderer.render(scene, camera);
}

animate();

// Ajustar al redimensionar ventana
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Interactividad del slider
const doseSlider = document.getElementById('doseSlider');
const doseValue = document.getElementById('doseValue');
const effectDescription = document.getElementById('effectDescription');

doseSlider.addEventListener('input', function() {
    const value = this.value;
    let doseText, effectText;

    if (value < 25) {
        doseText = "Dosis baja";
        effectText = "Efectos: Leve euforia, ligera empatía, mínimos efectos secundarios.";
    } else if (value < 50) {
        doseText = "Dosis moderada";
        effectText = "Efectos: Euforia, empatía, aumento de energía, leve alteración sensorial.";
    } else if (value < 75) {
        doseText = "Dosis alta";
        effectText = "Efectos: Euforia intensa, alteración sensorial notable, posibles efectos adversos como ansiedad o náuseas.";
    } else {
        doseText = "Dosis muy alta";
        effectText = "Efectos: Alto riesgo de efectos adversos graves como hipertermia, confusión, pánico y posibles daños neurológicos.";
    }

    doseValue.textContent = doseText;
    effectDescription.textContent = effectText;
});

// Smooth scrolling para enlaces de navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Efecto de pulsación en las partículas
function pulseParticles() {
    const positions = particles.attributes.position.array;
    
    for (let i = 0; i < positions.length; i += 3) {
        const x = positions[i];
        const y = positions[i + 1];
        const z = positions[i + 2];
        
        const distance = Math.sqrt(x * x + y * y + z * z);
        const pulse = Math.sin(Date.now() * 0.001 + distance * 0.1) * 0.5;
        
        positions[i] = x + (x / distance) * pulse * 0.1;
        positions[i + 1] = y + (y / distance) * pulse * 0.1;
        positions[i + 2] = z + (z / distance) * pulse * 0.1;
    }
    
    particles.attributes.position.needsUpdate = true;
}

// Actualizar la animación para incluir el efecto de pulsación
const originalAnimate = animate;
animate = function() {
    originalAnimate();
    pulseParticles();
};