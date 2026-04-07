// 1. THREE.JS Background: Immersive Deep Sea Scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);
const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector("#bg-canvas"),
  antialias: true,
  alpha: true,
});

renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.setZ(30);

// Add fog for "depth"
scene.fog = new THREE.FogExp2(0x020b16, 0.02);

// Create Particles (Bubbles)
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 2000;
const posArray = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i++) {
  posArray[i] = (Math.random() - 0.5) * 100;
}

particlesGeometry.setAttribute(
  "position",
  new THREE.BufferAttribute(posArray, 3),
);
const particlesMaterial = new THREE.PointsMaterial({
  size: 0.08,
  color: 0xffffff,
  transparent: true,
  opacity: 0.4,
  blending: THREE.AdditiveBlending,
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// Sea Floor Grid (Engineering Style)
const grid = new THREE.GridHelper(200, 60, 0xff0000, 0x020b16);
grid.position.y = -15;
scene.add(grid);

// 3D ROV Model (Hyper-Realistic Industrial Design)
const rovGroup = new THREE.Group();

// 1. Structural Tubular Frame
const frameMaterial = new THREE.MeshStandardMaterial({
  color: 0x222222,
  metalness: 0.8,
  roughness: 0.2,
});
const pipeGeom = new THREE.CylinderGeometry(0.1, 0.1, 4.5);

const createPipe = (pos, rot) => {
  const pipe = new THREE.Mesh(pipeGeom, frameMaterial);
  pipe.position.set(pos.x, pos.y, pos.z);
  pipe.rotation.set(rot.x, rot.y, rot.z);
  rovGroup.add(pipe);
};

// Horizontal Pipes
createPipe({ x: 0, y: 1.1, z: 1.5 }, { x: 0, y: 0, z: Math.PI / 2 });
createPipe({ x: 0, y: -1.1, z: 1.5 }, { x: 0, y: 0, z: Math.PI / 2 });
createPipe({ x: 0, y: 1.1, z: -1.5 }, { x: 0, y: 0, z: Math.PI / 2 });
createPipe({ x: 0, y: -1.1, z: -1.5 }, { x: 0, y: 0, z: Math.PI / 2 });

// Vertical Pipes
const vPipeGeom = new THREE.CylinderGeometry(0.1, 0.1, 2.2);
const createVPipe = (x, z) => {
  const p = new THREE.Mesh(vPipeGeom, frameMaterial);
  p.position.set(x, 0, z);
  rovGroup.add(p);
};
createVPipe(2.2, 1.5);
createVPipe(-2.2, 1.5);
createVPipe(2.2, -1.5);
createVPipe(-2.2, -1.5);

// 2. Main Electronics Pressure Vessel
const vesselGeom = new THREE.CylinderGeometry(0.8, 0.8, 3.5, 32);
const vesselMat = new THREE.MeshStandardMaterial({
  color: 0x050505,
  metalness: 0.9,
  roughness: 0.1,
});
const vessel = new THREE.Mesh(vesselGeom, vesselMat);
vessel.rotation.z = Math.PI / 2;
rovGroup.add(vessel);

// 3. Buoyancy Modules (Red)
const foamGeom = new THREE.BoxGeometry(4, 0.6, 1.2);
const foamMat = new THREE.MeshStandardMaterial({
  color: 0xff0000,
  roughness: 0.5,
});
const foamL = new THREE.Mesh(foamGeom, foamMat);
foamL.position.set(0, 1.3, 1.2);
rovGroup.add(foamL);
const foamR = foamL.clone();
foamR.position.z = -1.2;
rovGroup.add(foamR);

// 4. Hyper-Detailed Thrusters
const thrusterPositions = [
  { x: 2.4, y: 0, z: 1.8, rot: [0, 0, 0] },
  { x: -2.4, y: 0, z: 1.8, rot: [0, 0, 0] },
  { x: 2.4, y: 0, z: -1.8, rot: [0, 0, 0] },
  { x: -2.4, y: 0, z: -1.8, rot: [0, 0, 0] },
  { x: 0, y: 1.2, z: 0, rot: [Math.PI / 2, 0, 0] }, // Vertical
  { x: 0, y: -1.2, z: 0, rot: [Math.PI / 2, 0, 0] }, // Vertical
];

const thrusterBlades = [];

thrusterPositions.forEach((pos) => {
  const tGroup = new THREE.Group();

  // Shroud
  const shroudGeom = new THREE.CylinderGeometry(0.6, 0.6, 0.8, 32, 1, true);
  const shroud = new THREE.Mesh(shroudGeom, frameMaterial);
  shroud.rotation.x = Math.PI / 2;
  tGroup.add(shroud);

  // Internal Hub
  const hubGeom = new THREE.SphereGeometry(0.2, 16, 16);
  const hub = new THREE.Mesh(hubGeom, frameMaterial);
  tGroup.add(hub);

  // Blades
  const bladeGeom = new THREE.BoxGeometry(0.5, 0.05, 0.1);
  const bladeMat = new THREE.MeshStandardMaterial({ color: 0xff0000 });
  const bladeGroup = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const b = new THREE.Mesh(bladeGeom, bladeMat);
    b.rotation.z = (i * Math.PI) / 2;
    b.position.x = 0.25;
    bladeGroup.add(b);
  }
  tGroup.add(bladeGroup);
  thrusterBlades.push(bladeGroup);

  tGroup.position.set(pos.x, pos.y, pos.z);
  tGroup.rotation.set(pos.rot[0], pos.rot[1], pos.rot[2]);
  rovGroup.add(tGroup);
});

// 5. Sensor Array & Wiring (Cables)
const cableMat = new THREE.LineBasicMaterial({ color: 0x333333 });
for (let i = 0; i < 5; i++) {
  const points = [];
  points.push(new THREE.Vector3(0, 0, 0));
  points.push(
    new THREE.Vector3(
      (Math.random() - 0.5) * 4,
      (Math.random() - 0.5) * 2,
      (Math.random() - 0.5) * 3,
    ),
  );
  const cableGeom = new THREE.BufferGeometry().setFromPoints(points);
  const cable = new THREE.Line(cableGeom, cableMat);
  rovGroup.add(cable);
}

scene.add(rovGroup);

// Lights
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const spot1 = new THREE.SpotLight(0xffffff, 2);
spot1.position.set(10, 10, 10);
scene.add(spot1);

const redLight = new THREE.PointLight(0xff0000, 1, 20);
redLight.position.set(0, 0, 2);
rovGroup.add(redLight);

// Animation Loop
let mouseX = 0;
let mouseY = 0;
let targetX = 0;
let targetY = 0;

// ===== ADDED CODE =====
// IMU Telemetry base and target values
let currentPitch = -1.45, targetPitch = -1.45;
let currentYaw = 43.12, targetYaw = 43.12;
let imuRoll = 2.31;
let imuAccelX = 0.14, imuAccelY = -0.22, imuAccelZ = 9.81;

// DOM Elements for Telemetry
const elPitch = document.getElementById("val-pitch");
const elRoll = document.getElementById("val-roll");
const elYaw = document.getElementById("val-yaw");
const elAccelX = document.getElementById("val-accel-x");
const elAccelY = document.getElementById("val-accel-y");
const elAccelZ = document.getElementById("val-accel-z");
// ===== END ADDED CODE =====

window.addEventListener("mousemove", (e) => {
  mouseX = (e.clientX - window.innerWidth / 2) / 100;
  mouseY = (e.clientY - window.innerHeight / 2) / 100;

  // ===== ADDED CODE =====
  // Set target telemetry based on mouse position
  // Left/Right changes Yaw, Up/Down changes Pitch
  const normalizedX = (e.clientX / window.innerWidth) - 0.5;
  const normalizedY = (e.clientY / window.innerHeight) - 0.5;

  targetYaw = 43.12 + (normalizedX * 60); // +-30 degrees
  targetPitch = -1.45 + (normalizedY * 30); // +-15 degrees
  // ===== END ADDED CODE =====
});

function animate() {
  requestAnimationFrame(animate);

  // Thruster Blade Rotation
  thrusterBlades.forEach((b) => {
    b.rotation.x += 0.2;
  });

  // Smooth camera movement
  targetX += (mouseX - targetX) * 0.05;
  targetY += (mouseY - targetY) * 0.05;
  camera.position.x = targetX * 2;
  camera.position.y = -targetY * 2;
  camera.lookAt(scene.position);

  // ROV "Swimming" movement
  const time = Date.now() * 0.001;

  // ===== ADDED CODE =====
  // Smoothly interpolate current Pitch and Yaw towards targets
  currentPitch += (targetPitch - currentPitch) * 0.05;
  currentYaw += (targetYaw - currentYaw) * 0.05;

  // Simulate small floating movement for Roll and slight Acceleration changes
  imuRoll = 2.31 + Math.sin(time * 2) * 5;
  imuAccelX = 0.14 + Math.cos(time * 1.5) * 0.2;
  imuAccelY = -0.22 + Math.sin(time * 2.5) * 0.3;
  imuAccelZ = 9.81 + Math.cos(time * 3) * 0.1;

  // Update DOM elements smoothly
  if (elPitch) elPitch.innerText = currentPitch.toFixed(2) + "°";
  if (elRoll) elRoll.innerText = imuRoll.toFixed(2) + "°";
  if (elYaw) elYaw.innerText = currentYaw.toFixed(2) + "°";
  if (elAccelX) elAccelX.innerText = imuAccelX.toFixed(2);
  if (elAccelY) elAccelY.innerText = imuAccelY.toFixed(2);
  if (elAccelZ) elAccelZ.innerText = imuAccelZ.toFixed(2);

  // Apply telemetry to the 3D ROV
  rovGroup.position.y = Math.sin(time) * 1.2;
  // Convert interpolated pitch/yaw/roll from degrees to radians for visual tilt
  rovGroup.rotation.x = currentPitch * (Math.PI / 180) * 0.5;
  rovGroup.rotation.y = -(currentYaw - 43.12) * (Math.PI / 180) * 0.5;
  rovGroup.rotation.z = (Math.sin(time * 0.5) * 0.05) + (imuRoll * (Math.PI / 180) * 0.2);
  // ===== END ADDED CODE =====

  // Particles rising like bubbles
  particlesMesh.position.y += 0.01;
  if (particlesMesh.position.y > 20) particlesMesh.position.y = -20;
  particlesMesh.rotation.y += 0.0005;

  renderer.render(scene, camera);
}

animate();

// Handle Resize
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// 2. GSAP & Interaction Logic
gsap.registerPlugin(ScrollTrigger);

// Sticky Header
const header = document.getElementById("main-header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
});

// Mobile Menu Toggle
const menuToggle = document.getElementById("mobile-menu");
const navLinks = document.querySelector(".nav-links");
const logo = document.querySelector(".logo");

if (logo && !window.location.pathname.includes("archives.html")) {
  logo.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  menuToggle.classList.toggle("active");
});

// Close menu on link click
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.classList.remove("active");
  });
});

// Hero Entry Animation
const heroTl = gsap.timeline();
heroTl
  .from(".hud-line", { width: 0, duration: 1, ease: "power4.out" })
  .from(".subtitle", { opacity: 0, y: 20, duration: 0.8 }, "-=0.5")
  .from(
    ".glitch",
    { opacity: 0, scale: 0.9, duration: 1, ease: "back.out(1.7)" },
    "-=0.5",
  )
  .from(".tagline", { opacity: 0, y: 20, duration: 0.8 }, "-=0.8")
  .from(
    ".hero-btns .btn-primary, .hero-btns .btn-secondary",
    { opacity: 0, y: 30, stagger: 0.2, duration: 0.8 },
    "-=0.5",
  );

// Reveal Sections on Scroll
const revealElements = document.querySelectorAll(
  ".section-title, .ach-card, .spec-card, .member-card, .gallery-item, .timeline-item, .archive-card",
);
revealElements.forEach((el) => {
  gsap.from(el, {
    scrollTrigger: {
      trigger: el,
      start: "top 85%",
      toggleActions: "play none none reverse",
    },
    y: 60,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
  });
});

// Counter Animation
const counters = document.querySelectorAll(".counter");
counters.forEach((counter) => {
  const target = +counter.getAttribute("data-target");

  ScrollTrigger.create({
    trigger: counter,
    start: "top 90%",
    onEnter: () => {
      let count = 0;
      const updateCount = () => {
        const inc = target / 100;
        if (count < target) {
          count += inc;
          counter.innerText = Math.ceil(count);
          setTimeout(updateCount, 20);
        } else {
          counter.innerText = target;
        }
      };
      updateCount();
    },
  });
});

// Loader Removal
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  const progressFill = document.querySelector(".progress-fill");

  // Simulate loading progress
  setTimeout(() => {
    loader.style.opacity = "0";
    setTimeout(() => {
      loader.style.display = "none";
    }, 800);
  }, 2000);
});

// Form Submission (Visual Feedback)
const form = document.getElementById("recruitment-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = form.querySelector("button");
    const originalText = btn.innerText;

    btn.innerText = "TRANSMITTING...";
    btn.style.background = "#ff0000";
    btn.style.boxShadow = "0 0 20px #ff0000";

    setTimeout(() => {
      btn.innerText = "DATA TRANSMITTED";
      btn.style.background = "#00ff00";
      btn.style.boxShadow = "0 0 20px #00ff00";

      setTimeout(() => {
        const loader = document.getElementById("loader");
        if (loader) {
          loader.innerHTML = `
            <div class="loader-content">
              <div class="scanner" style="background: #00ff00; box-shadow: 0 0 15px #00ff00;"></div>
              <p class="loader-text" style="color: #00ff00; font-size: 1.5rem; margin-bottom: 10px;">ACCESS GRANTED</p>
              <p class="loader-text" style="color: #fff; font-size: 1rem; margin-top: 10px;">INITIATING SECURE TRANSFER...</p>
            </div>
          `;
          loader.style.display = "flex";
          // Force layout
          void loader.offsetWidth;
          loader.style.opacity = "1";

          setTimeout(() => {
            window.location.href = "thank-you.html";
          }, 1500);
        } else {
          window.location.href = "thank-you.html";
        }
      }, 500);
    }, 1500);
  });
}

const toggle = document.getElementById("theme-toggle");

if (toggle) {
  if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-mode");
    toggle.checked = true;
  }

  toggle.addEventListener("change", () => {
    document.body.classList.toggle("light-mode");
    if (toggle.checked) {
      localStorage.setItem("theme", "light");
    } else {
      localStorage.setItem("theme", "dark");
    }
  });
}
// ============================================================
// COLOR THEME SWITCHER — OVERFLOW ROBOTICS (FIXED)
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  const ALL_THEMES = ['theme-red', 'theme-blue', 'theme-green', 'theme-yellow'];
  const STORAGE_KEY = 'overflow-color-theme';
  const DEFAULT_THEME = 'theme-red';

  const paletteBtn = document.getElementById('theme-palette-btn');
  const dropdown = document.getElementById('theme-dropdown');
  const options = document.querySelectorAll('.theme-option');

  if (!paletteBtn || !dropdown) {
    console.error('[Theme Switcher] Elements not found. Check HTML IDs.');
    return;
  }

  // Map theme names to Three.js hex colors
  const THEME_COLORS = {
    'theme-red': 0xff0000,
    'theme-blue': 0x0077ff,
    'theme-green': 0x00ff88,
    'theme-yellow': 0xffd000,
  };

  function applyTheme(theme) {
    // 1. CSS classes (existing logic)
    document.body.classList.remove(...ALL_THEMES);
    document.body.classList.add(theme);
    options.forEach(opt => {
      opt.classList.toggle('active', opt.dataset.theme === theme);
    });
    localStorage.setItem(STORAGE_KEY, theme);

    // 2. Update Three.js scene colors
    const color = THEME_COLORS[theme] || 0xff0000;

    // Grid floor lines
    if (grid) {
      grid.material.color.setHex(color);
    }

    // Foam/buoyancy modules (the red blocks on the ROV)
    if (foamMat) {
      foamMat.color.setHex(color);
    }

    // Thruster blades
    rovGroup.traverse((child) => {
      if (child.isMesh && child.material && child.material.color) {
        // Only recolor the red parts (blades), not the dark frame
        if (child.material !== frameMaterial && child.material !== vesselMat) {
          child.material.color.setHex(color);
        }
      }
    });

    // Point light glow color
    if (redLight) {
      redLight.color.setHex(color);
    }
  }
  // Load saved theme
  const saved = localStorage.getItem(STORAGE_KEY) || DEFAULT_THEME;
  applyTheme(saved);

  // Toggle dropdown
  paletteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('open');
  });

  // Select a theme
  options.forEach(opt => {
    opt.addEventListener('click', () => {
      applyTheme(opt.dataset.theme);
      setTimeout(() => dropdown.classList.remove('open'), 180);
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#theme-switcher')) {
      dropdown.classList.remove('open');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') dropdown.classList.remove('open');
  });
});