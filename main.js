// Full 3D Portfolio Experience - Inspired by Igloo Inc
class Portfolio3D {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.objects = [];
        this.projects = [
            {
                name: "AI Chat Platform",
                description: "Real-time chat with AI integration, WebSocket sync, and advanced NLP",
                tags: ["React", "Node.js", "WebSocket", "MongoDB"],
                color: 0x7D33FF
            },
            {
                name: "E-Commerce Platform",
                description: "Full-stack commerce solution with Stripe, inventory, and analytics",
                tags: ["Next.js", "Stripe API", "PostgreSQL", "Tailwind"],
                color: 0x2A5CAA
            },
            {
                name: "Data Dashboard",
                description: "Interactive analytics with D3.js visualization and real-time updates",
                tags: ["React", "D3.js", "REST API", "WebGL"],
                color: 0x49B3FC
            },
            {
                name: "Design System",
                description: "Comprehensive component library with 100+ components and documentation",
                tags: ["Storybook", "React", "TypeScript"],
                color: 0xAEEEC4
            },
            {
                name: "CMS Platform",
                description: "Headless CMS with drag-drop builder and multi-language support",
                tags: ["Vue.js", "MongoDB", "Firebase"],
                color: 0xFA5D29
            },
            {
                name: "3D Portfolio",
                description: "Immersive web experience with Three.js and custom shaders",
                tags: ["Three.js", "GSAP", "WebGL"],
                color: 0x886a3d
            }
        ];
        this.selectedProject = null;
        this.init();
    }

    init() {
        try {
            this.setupScene();
            this.createUI();
            this.loadResources();
            window.addEventListener('resize', () => this.onWindowResize());
            window.addEventListener('click', (e) => this.onMouseClick(e));
            this.animate();
        } catch (error) {
            console.error('Initialization error:', error);
        }
    }

    setupScene() {
        // Scene
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0xA0A5B1);
        this.scene.fog = new THREE.FogExp2(0xA0A5B1, 0.0008);

        // Camera
        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            10000
        );
        this.camera.position.z = 30;

        // Renderer
        const appContainer = document.getElementById('app');
        this.renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance'
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.setClearColor(0xA0A5B1);
        appContainer.appendChild(this.renderer.domElement);

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        this.scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0x7D33FF, 0.8);
        directionalLight.position.set(10, 10, 10);
        this.scene.add(directionalLight);

        const pointLight = new THREE.PointLight(0x49B3FC, 0.6);
        pointLight.position.set(-10, -10, 10);
        this.scene.add(pointLight);
    }

    loadResources() {
        // Create particle system
        this.createParticles();

        // Create project objects
        this.createProjectObjects();

        // Animate loader out
        setTimeout(() => this.hideLoader(), 800);
    }

    createParticles() {
        const particleCount = 150;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount * 3; i += 3) {
            positions[i] = (Math.random() - 0.5) * 100;
            positions[i + 1] = (Math.random() - 0.5) * 100;
            positions[i + 2] = (Math.random() - 0.5) * 100;

            // Mix of purple and blue colors
            if (Math.random() > 0.5) {
                colors[i] = 0.49; // R
                colors[i + 1] = 0.2; // G
                colors[i + 2] = 1; // B
            } else {
                colors[i] = 0.29; // R
                colors[i + 1] = 0.33; // G
                colors[i + 2] = 0.67; // B
            }
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const material = new THREE.PointsMaterial({
            size: 0.3,
            vertexColors: true,
            transparent: true,
            opacity: 0.6,
            sizeAttenuation: true
        });

        const points = new THREE.Points(geometry, material);
        this.scene.add(points);
    }

    createProjectObjects() {
        const radius = 25;
        const projectCount = this.projects.length;

        this.projects.forEach((project, index) => {
            const angle = (index / projectCount) * Math.PI * 2;
            const x = Math.cos(angle) * radius;
            const z = Math.sin(angle) * radius;

            // Create cube for project
            const geometry = new THREE.IcosahedronGeometry(2, 4);
            const material = new THREE.MeshStandardMaterial({
                color: project.color,
                metalness: 0.7,
                roughness: 0.3,
                emissive: project.color,
                emissiveIntensity: 0.3,
                wireframe: false
            });

            const mesh = new THREE.Mesh(geometry, material);
            mesh.position.set(x, 0, z);
            mesh.castShadow = true;
            mesh.receiveShadow = true;

            // Store project data
            mesh.userData.projectIndex = index;
            mesh.userData.project = project;
            mesh.userData.basePosition = { x, y: 0, z };
            mesh.userData.rotationSpeed = {
                x: (Math.random() - 0.5) * 0.005,
                y: (Math.random() - 0.5) * 0.005,
                z: (Math.random() - 0.5) * 0.005
            };

            this.scene.add(mesh);
            this.objects.push(mesh);
        });
    }

    createUI() {
        // Create UI overlay
        const overlay = document.createElement('div');
        overlay.className = 'ui-overlay';

        // Navigation
        const nav = document.createElement('div');
        nav.className = 'navigation';
        nav.innerHTML = `
            <div class="nav-item">Portfolio</div>
            <div class="nav-item">About</div>
            <div class="nav-item">Contact</div>
        `;
        overlay.appendChild(nav);

        // Info Panel
        const info = document.createElement('div');
        info.className = 'info-panel';
        info.innerHTML = `
            <div class="info-text">Click on objects to explore projects</div>
            <div class="info-text">Nikhil Varghese</div>
            <div class="info-text">Creative Developer & Digital Architect</div>
        `;
        overlay.appendChild(info);

        // Social Links
        const social = document.createElement('div');
        social.className = 'social-links';
        social.innerHTML = `
            <a href="https://github.com" class="social-link">GitHub</a>
            <a href="https://linkedin.com" class="social-link">LinkedIn</a>
            <a href="https://twitter.com" class="social-link">Twitter</a>
        `;
        overlay.appendChild(social);

        // Project Info Modal
        const projectInfo = document.createElement('div');
        projectInfo.id = 'project-info';
        projectInfo.className = 'project-info';
        projectInfo.innerHTML = `
            <button class="close-btn">×</button>
            <h2 id="project-name"></h2>
            <p id="project-desc"></p>
            <div class="project-tags" id="project-tags"></div>
            <a href="#" id="project-link" style="color: #49B3FC; text-decoration: none;">View Full Project →</a>
        `;
        projectInfo.querySelector('.close-btn').addEventListener('click', () => {
            projectInfo.classList.remove('active');
            this.selectedProject = null;
        });
        overlay.appendChild(projectInfo);

        document.body.appendChild(overlay);
    }

    onMouseClick(event) {
        // Raycasting
        const raycaster = new THREE.Raycaster();
        const mouse = new THREE.Vector2(
            (event.clientX / window.innerWidth) * 2 - 1,
            -(event.clientY / window.innerHeight) * 2 + 1
        );

        raycaster.setFromCamera(mouse, this.camera);
        const intersects = raycaster.intersectObjects(this.objects);

        if (intersects.length > 0) {
            const clickedObject = intersects[0].object;
            this.selectProject(clickedObject.userData.projectIndex);
        }
    }

    selectProject(index) {
        const project = this.projects[index];
        const projectInfo = document.getElementById('project-info');

        document.getElementById('project-name').textContent = project.name;
        document.getElementById('project-desc').textContent = project.description;

        const tagsContainer = document.getElementById('project-tags');
        tagsContainer.innerHTML = project.tags
            .map(tag => `<span class="project-tag">${tag}</span>`)
            .join('');

        projectInfo.classList.add('active');
        this.selectedProject = index;

        // Animate camera towards object
        const targetObject = this.objects[index];
        gsap.to(this.camera.position, {
            x: targetObject.position.x * 1.5,
            y: targetObject.position.y + 5,
            z: targetObject.position.z * 1.5,
            duration: 0.8,
            ease: 'power2.inOut'
        });
    }

    hideLoader() {
        const loader = document.querySelector('.loader');
        loader.classList.add('hidden');
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        if (!this.renderer || !this.scene || !this.camera) return;

        // Animate objects
        this.objects.forEach(obj => {
            obj.rotation.x += obj.userData.rotationSpeed.x;
            obj.rotation.y += obj.userData.rotationSpeed.y;
            obj.rotation.z += obj.userData.rotationSpeed.z;

            // Floating animation
            const time = Date.now() * 0.0005;
            obj.position.y = obj.userData.basePosition.y + Math.sin(time + obj.userData.projectIndex) * 2;

            // Highlight selected
            if (this.selectedProject === obj.userData.projectIndex) {
                obj.material.emissiveIntensity = 0.8;
            } else {
                obj.material.emissiveIntensity = 0.3;
            }
        });

        // Slowly rotate camera
        const time = Date.now() * 0.00005;
        const cameraRadius = 40;
        if (!this.selectedProject) {
            this.camera.position.x = Math.sin(time) * cameraRadius;
            this.camera.position.z = Math.cos(time) * cameraRadius;
            this.camera.lookAt(0, 0, 0);
        }

        this.renderer.render(this.scene, this.camera);
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new Portfolio3D();
});
