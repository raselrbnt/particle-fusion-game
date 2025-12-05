/* ===================================
   INTERACTIVE PARTICLE SYSTEM
   Reactive particles with mouse interaction
   =================================== */

class ParticleSystem {
    constructor() {
        this.canvas = document.getElementById('particleCanvas');
        this.ctx = this.canvas.getContext('2d');

        // Canvas dimensions
        this.width = 0;
        this.height = 0;

        // Mouse tracking
        this.mouse = {
            x: -1000,
            y: -1000,
            radius: 120, // Repulsion radius
        };

        // Particles array
        this.particles = [];
        this.orbitingParticles = [];

        // Config
        this.config = {
            particleCount: 100,
            orbitingCount: 2,
            friction: 0.92,
            easeSpeed: 0.05,
            repulsionForce: 15,
            colorsDark: ['#7dd3fc', '#c084fc', '#60a5fa', '#a78bfa'],
            colorsLight: ['#0ea5e9', '#8b5cf6', '#0284c7', '#7c3aed'],
        };

        // Animation
        this.animationId = null;

        this.init();
    }

    /**
     * Get current theme colors
     */
    getColors() {
        const isLight = document.body.classList.contains('light-theme');
        return isLight ? this.config.colorsLight : this.config.colorsDark;
    }

    /**
     * Get orbiting particle color
     */
    getOrbitingColor() {
        const isLight = document.body.classList.contains('light-theme');
        return isLight ? '#0ea5e9' : '#a5f3fc';
    }

    /**
     * Initialize particle system
     */
    init() {
        this.resize();
        this.createParticles();
        this.createOrbitingParticles();
        this.attachEventListeners();
        this.animate();

        console.log('✨ Particle system initialized');
    }

    /**
     * Resize canvas to fill viewport
     */
    resize() {
        // Make canvas slightly larger to ensure full coverage
        this.width = window.innerWidth;
        this.height = window.innerHeight;

        this.canvas.width = this.width;
        this.canvas.height = this.height;

        // Recreate particles on resize
        if (this.particles.length > 0) {
            this.createParticles();
        }
    }

    /**
     * Create static background particles
     */
    createParticles() {
        this.particles = [];
        const colors = this.getColors();

        for (let i = 0; i < this.config.particleCount; i++) {
            const x = Math.random() * this.width;
            const y = Math.random() * this.height;

            this.particles.push({
                baseX: x,
                baseY: y,
                x: x,
                y: y,
                vx: 0,
                vy: 0,
                // Drift properties untuk gerakan floating
                driftX: (Math.random() - 0.5) * 0.3, // -0.15 to 0.15
                driftY: (Math.random() - 0.5) * 0.3,
                driftSpeed: Math.random() * 0.5 + 0.3, // 0.3-0.8
                driftAngle: Math.random() * Math.PI * 2,
                size: Math.random() * 1.5 + 1.5, // 1.5-3px
                opacity: Math.random() * 0.3 + 0.5, // 0.5-0.8
                color: colors[Math.floor(Math.random() * colors.length)],
                glowSize: Math.random() * 3 + 2,
            });
        }
    }

    /**
     * Create orbiting particles that follow cursor
     */
    createOrbitingParticles() {
        this.orbitingParticles = [];
        const orbitColor = this.getOrbitingColor();

        for (let i = 0; i < this.config.orbitingCount; i++) {
            this.orbitingParticles.push({
                angle: ((Math.PI * 2) / this.config.orbitingCount) * i,
                radius: Math.random() * 20 + 20, // 20-40px
                speed: Math.random() * 0.7 + 0.5, // 0.5-1.2 rad/s
                size: Math.random() * 2 + 4, // 4-6px
                color: orbitColor,
                glowSize: 6,
            });
        }
    }

    /**
     * Attach mouse event listeners
     */
    attachEventListeners() {
        // Track mouse position
        document.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });

        // Reset mouse position when leaving window
        document.addEventListener('mouseleave', () => {
            this.mouse.x = -1000;
            this.mouse.y = -1000;
        });

        // Handle window resize
        window.addEventListener('resize', () => this.resize());
    }

    /**
     * Calculate distance between two points
     */
    distance(x1, y1, x2, y2) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        return Math.sqrt(dx * dx + dy * dy);
    }

    /**
     * Update particle positions with physics
     */
    updateParticles() {
        this.particles.forEach((particle) => {
            // Update drift angle untuk circular floating motion
            particle.driftAngle += particle.driftSpeed * 0.01;

            // Calculate drift offset dari base position
            const driftOffsetX = Math.cos(particle.driftAngle) * 15;
            const driftOffsetY = Math.sin(particle.driftAngle) * 15;

            // Update base position dengan drift
            const targetX = particle.baseX + driftOffsetX;
            const targetY = particle.baseY + driftOffsetY;

            // Calculate distance from mouse
            const dist = this.distance(
                particle.x,
                particle.y,
                this.mouse.x,
                this.mouse.y
            );

            // Apply repulsion force if within radius
            if (dist < this.mouse.radius) {
                const angle = Math.atan2(
                    particle.y - this.mouse.y,
                    particle.x - this.mouse.x
                );

                // Force decreases with distance
                const force = (this.mouse.radius - dist) / this.mouse.radius;
                const forceX =
                    Math.cos(angle) * force * this.config.repulsionForce;
                const forceY =
                    Math.sin(angle) * force * this.config.repulsionForce;

                particle.vx += forceX;
                particle.vy += forceY;
            }

            // Apply friction to velocity
            particle.vx *= this.config.friction;
            particle.vy *= this.config.friction;

            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;

            // Ease back to target position (baseX + drift)
            const dx = targetX - particle.x;
            const dy = targetY - particle.y;

            particle.x += dx * this.config.easeSpeed;
            particle.y += dy * this.config.easeSpeed;
        });
    }

    /**
     * Update orbiting particles around cursor
     */
    updateOrbitingParticles() {
        this.orbitingParticles.forEach((orbiter) => {
            // Update angle
            orbiter.angle += orbiter.speed * 0.016; // ~60fps

            // Keep angle in range
            if (orbiter.angle > Math.PI * 2) {
                orbiter.angle -= Math.PI * 2;
            }
        });
    }

    /**
     * Draw a single particle
     */
    drawParticle(x, y, size, color, opacity, glowSize) {
        this.ctx.save();

        // Glow effect
        this.ctx.shadowBlur = glowSize;
        this.ctx.shadowColor = color;

        // Draw particle
        this.ctx.globalAlpha = opacity;
        this.ctx.fillStyle = color;
        this.ctx.beginPath();
        this.ctx.arc(x, y, size, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.restore();
    }

    /**
     * Render all particles
     */
    render() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.width, this.height);

        // Draw static particles
        this.particles.forEach((particle) => {
            this.drawParticle(
                particle.x,
                particle.y,
                particle.size,
                particle.color,
                particle.opacity,
                particle.glowSize
            );
        });

        // Draw orbiting particles around cursor
        if (this.mouse.x > 0 && this.mouse.y > 0) {
            this.orbitingParticles.forEach((orbiter) => {
                const x =
                    this.mouse.x + Math.cos(orbiter.angle) * orbiter.radius;
                const y =
                    this.mouse.y + Math.sin(orbiter.angle) * orbiter.radius;

                this.drawParticle(
                    x,
                    y,
                    orbiter.size,
                    orbiter.color,
                    0.9,
                    orbiter.glowSize
                );
            });
        }
    }

    /**
     * Main animation loop
     */
    animate() {
        this.updateParticles();
        this.updateOrbitingParticles();
        this.render();

        // Continue animation loop
        this.animationId = requestAnimationFrame(() => this.animate());
    }

    /**
     * Destroy particle system
     */
    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        console.log('❌ Particle system destroyed');
    }
}

// Initialize particle system when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.particleSystem = new ParticleSystem();
});
