// Interactive Scripts & 3D WebGL Scenes for Pratik Patil's Portfolio

document.addEventListener('DOMContentLoaded', () => {

  // 1. Dynamic Typewriter Effect
  const phrases = [
    "Autonomous AI Agents with LangGraph",
    "MCP Tools & Production RAG Pipelines",
    "High-Performance APIs with FastAPI",
    "Responsive Web Applications with React.js"
  ];

  let currentPhraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typedTextEl = document.getElementById('typed-text');

  function typeEffect() {
    if (!typedTextEl) return;
    const currentPhrase = phrases[currentPhraseIndex];

    if (isDeleting) {
      typedTextEl.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedTextEl.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentPhrase.length) {
      typeSpeed = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      currentPhraseIndex = (currentPhraseIndex + 1) % phrases.length;
      typeSpeed = 400;
    }

    setTimeout(typeEffect, typeSpeed);
  }

  typeEffect();

  // 2. Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // 3. Navbar scroll style enhancement
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.classList.add('bg-[#080c14]/95', 'shadow-xl', 'border-slate-800');
    } else {
      navbar.classList.remove('bg-[#080c14]/95', 'shadow-xl');
    }
  });

  // 4. Project Filtering
  const filterBtns = document.querySelectorAll('.project-filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active-filter'));
      btn.classList.add('active-filter');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'block';
          card.classList.add('fade-in');
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 5. Contact Form Handler
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('form-name').value;
      const email = document.getElementById('form-email').value;
      const subject = document.getElementById('form-subject').value;
      const message = document.getElementById('form-message').value;

      const mailtoLink = `mailto:pratikarjunpatil2863@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Hi Pratik,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;

      if (formStatus) {
        formStatus.classList.remove('hidden', 'text-red-400');
        formStatus.classList.add('text-cyan-400');
        formStatus.innerHTML = `<i class="fa-solid fa-circle-check"></i> Thank you ${name}! Opening your email client to send message...`;
      }

      setTimeout(() => {
        window.location.href = mailtoLink;
      }, 700);
    });
  }

  // 6. Interactive 3D Card Tilt Physics
  const tiltCards = document.querySelectorAll('.tilt-3d, .project-card > div');
  tiltCards.forEach(card => {
    card.classList.add('tilt-3d');
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 9;
      const rotateX = ((y / rect.height) - 0.5) * -9;
      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });

  // 7. Three.js 3D Neural AI Core + Background Particle Network
  if (typeof THREE !== 'undefined') {
    initHero3DCube();
    initBackground3DParticles();
  }

});

function initHero3DCube() {
  const container = document.getElementById('hero-3d-container');
  if (!container) return;

  const width = container.clientWidth || 440;
  const height = container.clientHeight || 240;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
  camera.position.z = 5.4;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.insertBefore(renderer.domElement, container.firstChild);

  // Studio Lights
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
  scene.add(ambientLight);

  const cyanLight = new THREE.PointLight(0x06b6d4, 2.5, 20);
  cyanLight.position.set(4, 4, 4);
  scene.add(cyanLight);

  const purpleLight = new THREE.PointLight(0x8b5cf6, 2.2, 20);
  purpleLight.position.set(-4, -3, 3);
  scene.add(purpleLight);

  // Main 3D AI Core Group
  const coreGroup = new THREE.Group();
  scene.add(coreGroup);

  // Outer Glass Box
  const outerGeo = new THREE.BoxGeometry(1.75, 1.75, 1.75);
  const outerMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.16,
    roughness: 0.15,
    metalness: 0.2
  });
  const outerCube = new THREE.Mesh(outerGeo, outerMat);
  coreGroup.add(outerCube);

  // Outer Luminous Wireframe Edges
  const edgesGeo = new THREE.EdgesGeometry(outerGeo);
  const edgesMat = new THREE.LineBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.9 });
  const outerEdges = new THREE.LineSegments(edgesGeo, edgesMat);
  coreGroup.add(outerEdges);

  // Inner Glowing Icosahedron Core
  const innerGeo = new THREE.IcosahedronGeometry(0.68, 0);
  const innerMat = new THREE.MeshStandardMaterial({
    color: 0x8b5cf6,
    emissive: 0x2563eb,
    emissiveIntensity: 0.65,
    roughness: 0.25,
    metalness: 0.7
  });
  const innerCore = new THREE.Mesh(innerGeo, innerMat);
  coreGroup.add(innerCore);

  const innerWire = new THREE.LineSegments(
    new THREE.EdgesGeometry(innerGeo),
    new THREE.LineBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.85 })
  );
  innerCore.add(innerWire);

  // Orbiting 3D Rings
  const ring1Geo = new THREE.TorusGeometry(1.65, 0.018, 16, 90);
  const ring1Mat = new THREE.MeshBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.65 });
  const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
  ring1.rotation.x = Math.PI / 3;
  ring1.rotation.y = Math.PI / 6;
  coreGroup.add(ring1);

  const ring2Geo = new THREE.TorusGeometry(1.95, 0.014, 16, 90);
  const ring2Mat = new THREE.MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.5 });
  const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
  ring2.rotation.x = -Math.PI / 3;
  ring2.rotation.y = -Math.PI / 5;
  coreGroup.add(ring2);

  // Orbiting Satellite Nodes
  const satGroup = new THREE.Group();
  const satColors = [0x06b6d4, 0x8b5cf6, 0x10b981, 0xf97316];
  const satPositions = [
    [1.65, 0, 0],
    [-1.65, 0, 0],
    [0, 1.35, 1.35],
    [0, -1.35, -1.35]
  ];
  satPositions.forEach((pos, idx) => {
    const orb = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 16, 16),
      new THREE.MeshBasicMaterial({ color: satColors[idx] })
    );
    orb.position.set(pos[0], pos[1], pos[2]);
    satGroup.add(orb);
  });
  coreGroup.add(satGroup);

  // Drag Interaction State
  let isDragging = false;
  let prevX = 0;
  let prevY = 0;
  let velX = 0.004;
  let velY = 0.007;

  container.addEventListener('pointerdown', (e) => {
    isDragging = true;
    prevX = e.clientX;
    prevY = e.clientY;
  });
  window.addEventListener('pointerup', () => {
    isDragging = false;
  });
  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - prevX;
    const dy = e.clientY - prevY;
    velY = dx * 0.008;
    velX = dy * 0.008;
    coreGroup.rotation.y += velY;
    coreGroup.rotation.x += velX;
    prevX = e.clientX;
    prevY = e.clientY;
  });

  window.addEventListener('resize', () => {
    const w = container.clientWidth || 440;
    const h = container.clientHeight || 240;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    if (!isDragging) {
      coreGroup.rotation.y += 0.006 + velY * 0.25;
      coreGroup.rotation.x += 0.002 + velX * 0.25;
      velX *= 0.94;
      velY *= 0.94;
    }

    innerCore.rotation.y -= 0.015;
    innerCore.rotation.x += 0.01;
    ring1.rotation.z += 0.008;
    ring2.rotation.z -= 0.006;
    satGroup.rotation.y += 0.012;
    coreGroup.position.y = Math.sin(t * 1.8) * 0.1;

    renderer.render(scene, camera);
  }
  animate();
}

function initBackground3DParticles() {
  const canvas = document.getElementById('bg-3d-canvas');
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 16;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

  const count = 240;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const c1 = new THREE.Color(0x06b6d4);
  const c2 = new THREE.Color(0x8b5cf6);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 36;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 24;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 18;
    const mixed = c1.clone().lerp(c2, Math.random());
    colors[i * 3] = mixed.r;
    colors[i * 3 + 1] = mixed.g;
    colors[i * 3 + 2] = mixed.b;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const mat = new THREE.PointsMaterial({
    size: 0.14,
    vertexColors: true,
    transparent: true,
    opacity: 0.65
  });
  const points = new THREE.Points(geo, mat);
  scene.add(points);

  let mouseX = 0;
  let mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 1.4;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 1.4;
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  function animate() {
    requestAnimationFrame(animate);
    points.rotation.y += 0.0007;
    points.rotation.x += 0.0003;
    camera.position.x += (mouseX - camera.position.x) * 0.03;
    camera.position.y += (-mouseY - camera.position.y) * 0.03;
    camera.lookAt(scene.position);
    renderer.render(scene, camera);
  }
  animate();
}
