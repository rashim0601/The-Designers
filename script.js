// Setup Three.js Scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("bgCanvas"), alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);

// Create geometry (festival lantern cube for demo)
const geometry = new THREE.BoxGeometry(2, 3, 2);
const material = new THREE.MeshStandardMaterial({ color: 0xffc107 });
const lantern = new THREE.Mesh(geometry, material);
scene.add(lantern);

// Light
const ambientLight = new THREE.AmbientLight(0xffffff, 1);
scene.add(ambientLight);

camera.position.z = 5;

// Animate
function animate() {
  requestAnimationFrame(animate);
  lantern.rotation.x += 0.01;
  lantern.rotation.y += 0.01;
  renderer.render(scene, camera);
}
animate();

// Resize handler
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth/window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

document.addEventListener("DOMContentLoaded", function() {
    const festivalDate = new Date("2025-12-31T00:00:00").getTime();
    
    const countdownFunction = setInterval(() => {
        const now = new Date().getTime();
        const distance = festivalDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = days.toString().padStart(2, "0");
        document.getElementById("hours").innerText = hours.toString().padStart(2, "0");
        document.getElementById("minutes").innerText = minutes.toString().padStart(2, "0");
        document.getElementById("seconds").innerText = seconds.toString().padStart(2, "0");

        if (distance < 0) {
            clearInterval(countdownFunction);
            document.querySelector("#countdown .timer").innerHTML = "<p>🎉 Happy Festival! 🎉</p>";
        }
    }, 1000);
});

