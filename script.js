// Earth–Moon Animation using Three.js
// Course: CS 4406 Programming Assignment Unit 6
// This program creates a 3D scene with the Earth and Moon.
// The Earth rotates slowly while the Moon rotates on its axis
// and orbits around the Earth. A light source on the right
// simulates sunlight and produces a day/night effect.
// // Create the scene
const scene = new THREE.Scene();

// Create camera
const camera = new THREE.PerspectiveCamera(
75,
window.innerWidth / window.innerHeight,
0.1,
1000
);

// Create renderer
const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Move camera backwards
camera.position.z = 8;

// --------------------------------
// LIGHT (Sun Simulation)
// --------------------------------

const light = new THREE.DirectionalLight(0xffffff, 3);
light.position.set(10,0,0); // right side
scene.add(light);

const ambientLight = new THREE.AmbientLight(0xffffff, 1);
scene.add(ambientLight);

// --------------------------------
// EARTH
// --------------------------------

// Earth texture
const earthTexture = new THREE.TextureLoader().load(
"./earth.jpg"
);

// Earth geometry
const earthGeometry = new THREE.SphereGeometry(2,32,32);

// Earth material
const earthMaterial = new THREE.MeshStandardMaterial({
map: earthTexture,
roughness: 1,
metalness: 0
});

// Earth mesh
const earth = new THREE.Mesh(earthGeometry, earthMaterial);
scene.add(earth);

// --------------------------------
// MOON
// --------------------------------

// Moon texture
const moonTexture = new THREE.TextureLoader().load(
"./moon.jpg"
);

// Moon geometry
const moonGeometry = new THREE.SphereGeometry(0.6,32,32);

// Moon material
const moonMaterial = new THREE.MeshStandardMaterial({
map: moonTexture,
roughness: 1,
metalness: 0
});

// Moon mesh
const moon = new THREE.Mesh(moonGeometry, moonMaterial);
scene.add(moon);

// Orbit variable
let angle = 0;

// --------------------------------
// ANIMATION LOOP
// --------------------------------

function animate(){

requestAnimationFrame(animate);

// Earth rotation
earth.rotation.y += 0.002;

// Moon rotation
moon.rotation.y += 0.01;

// Moon orbit around Earth
angle += 0.01;

const orbitRadius = 4;

moon.position.x = orbitRadius * Math.cos(angle);
moon.position.z = orbitRadius * Math.sin(angle);

// Render scene
renderer.render(scene, camera);
}

animate();
