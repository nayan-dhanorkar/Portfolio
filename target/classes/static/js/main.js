document.addEventListener('DOMContentLoaded', () => {
    loadSkills();
    loadProjects();
    setupContactForm();
    setupAntiGravity();
    setupCursor();
    setupParticles();
});

// Load Skills
async function loadSkills() {
    // 1. Load Rich Showcase
    const showcaseContainer = document.getElementById('showcase-container');
    if (showcaseContainer) {
        const showcases = await api.getShowcases(); // Ensure using api.getShowcases()
        if (showcases && showcases.length > 0) {
            showcaseContainer.innerHTML = showcases.map(item => `
                    <div class="showcase-card" data-tilt>
                        <img src="${item.imageUrl || 'images/placeholder-skill.png'}" alt="${item.title}" class="showcase-img">
                        <div class="showcase-content">
                            <h3 class="showcase-title">${item.title}</h3>
                            <p class="showcase-desc">${item.description}</p>
                            ${item.buttonLink ? `<a href="${item.buttonLink}" target="_blank" class="showcase-btn">${item.buttonText || 'Learn More'}</a>` : ''}
                        </div>
                    </div>
                `).join('');
        } else {
            showcaseContainer.innerHTML = '<p style="text-align:center; opacity:0.5;">No detailed skills added yet.</p>';
        }
    }

    // 2. Load Tools & Technologies
    const container = document.getElementById('skills-container');
    if (!container) return;

    const skills = await api.getSkills();
    // ... rest of existing logic for skills-container ...

    if (skills.length === 0) {
        container.innerHTML = '<p style="text-align:center; width:100%; opacity:0.5;">No skills added yet via Admin.</p>';
        return;
    }

    skills.forEach((skill, index) => {
        const card = document.createElement('div');
        card.className = `glass-card skill-card float-${index % 3 === 0 ? 'slow' : 'medium'}`;
        card.innerHTML = `
            <div style="text-align: center; width: 100%;">
                <h3 style="font-size: 1.2rem; margin: 0;">${skill.name}</h3>
            </div>
        `;

        // Hover Logic for Background
        card.addEventListener('mouseenter', () => {
            const overlay = document.getElementById('skill-bg-overlay');
            const bgUrl = `images/skills/${skill.name}.png`; // Remove leading slash for safety

            // 1. Set Image
            overlay.style.backgroundImage = `url('${bgUrl}')`;

            // 2. Position Overlay at Center of Card
            const section = document.getElementById('skills');
            const sectionRect = section.getBoundingClientRect();
            const cardRect = card.getBoundingClientRect();

            // Calculate center relative to the section container
            const relativeX = cardRect.left - sectionRect.left + (cardRect.width / 2);
            const relativeY = cardRect.top - sectionRect.top + (cardRect.height / 2);

            overlay.style.left = `${relativeX}px`;
            overlay.style.top = `${relativeY}px`;

            overlay.classList.add('active');
        });

        card.addEventListener('mouseleave', () => {
            const overlay = document.getElementById('skill-bg-overlay');
            overlay.classList.remove('active');
            // clear after transition? optional.
        });

        container.appendChild(card);
    });

    // Contact Form Toggle
    const contactBtn = document.getElementById('contact-toggle-btn');
    if (contactBtn) {
        contactBtn.addEventListener('click', () => {
            const formContainer = document.getElementById('contact-form-container');
            if (formContainer.style.display === 'none') {
                formContainer.style.display = 'block';
                // Scroll to it
                formContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
                formContainer.style.display = 'none';
            }
        });
    }
}

async function loadProjects() {
    const container = document.getElementById('projects-container');
    const projects = await api.getProjects();

    if (projects.length === 0) {
        container.innerHTML = '<p style="text-align:center; width:100%; opacity:0.5;">No projects added yet via Admin.</p>';
        return;
    }

    projects.forEach((project, index) => {
        const card = document.createElement('div');
        card.className = 'showcase-card';
        card.setAttribute('data-tilt', '');
        card.innerHTML = `
            <img src="${project.imageUrl || 'images/placeholder-skill.png'}" alt="${project.title}" class="showcase-img">
            <div class="showcase-content">
                <h3 class="showcase-title">${project.title}</h3>
                <p class="showcase-desc">${project.description}</p>
                <div style="margin-bottom: 1rem;">
                    ${project.techStack ? project.techStack.split(',').map(tech => `<span style="font-size:0.8rem; border:1px solid var(--glass-border); padding: 0.2rem 0.5rem; border-radius: 4px; margin-right:0.5rem; color:var(--text-color);">${tech.trim()}</span>`).join('') : ''}
                </div>
                <div style="display:flex; gap:1rem;">
                    ${project.demoUrl ? `<a href="${project.demoUrl}" target="_blank" class="showcase-btn">Live Demo</a>` : ''}
                    ${project.repoUrl ? `<a href="${project.repoUrl}" target="_blank" class="showcase-btn" style="background:transparent; border:1px solid var(--accent-color); color:var(--accent-color);">GitHub</a>` : ''}
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function setupContactForm() {
    const form = document.getElementById('contact-form');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const data = {
            name: document.getElementById('contact-name').value,
            email: document.getElementById('contact-email').value,
            message: document.getElementById('contact-message').value
        };

        const btn = form.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = 'Sending...';
        btn.disabled = true;

        const success = await api.sendContact(data);
        if (success) {
            btn.innerText = 'Sent!';
            form.reset();
            setTimeout(() => {
                btn.innerText = originalText;
                btn.disabled = false;
            }, 3000);
        } else {
            btn.innerText = 'Error';
            setTimeout(() => {
                btn.innerText = originalText;
                btn.disabled = false;
            }, 3000);
        }
    });
}

function setupAntiGravity() {
    let scrollTimer = null;

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;

        // Pause animations
        document.documentElement.style.setProperty('--animation-state', 'paused');
        if (scrollTimer) clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => {
            document.documentElement.style.setProperty('--animation-state', 'running');
        }, 150);

        // Parallax
        const parallaxElements = document.querySelectorAll('[data-scroll]');
        parallaxElements.forEach(el => {
            const speed = 0.2;
            el.style.transform = `translateY(${scrolled * speed}px)`;
        });

        const orb1 = document.querySelector('.orb-1');
        const orb2 = document.querySelector('.orb-2');
        if (orb1) orb1.style.transform = `translateY(${scrolled * 0.1}px)`;
        if (orb2) orb2.style.transform = `translateY(${-scrolled * 0.15}px)`;
    });

    // Tilt (Fixed: Use clientX/Y to avoid scroll-based drift)
    document.addEventListener('mousemove', (e) => {
        document.querySelectorAll('[data-tilt]').forEach(item => {
            const speed = item.getAttribute('data-speed') || 2;
            // Corrected: Use clientX/Y which is relative to viewport, not document
            const x = (window.innerWidth / 2 - e.clientX) / 50;
            const y = (window.innerHeight / 2 - e.clientY) / 50;

            item.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
}

function setupCursor() {
    const cursor = document.querySelector('.cursor-glow');
    if (!cursor) return;

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
}

function setupParticles() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            "particles": {
                "number": {
                    "value": 80,
                    "density": {
                        "enable": true,
                        "value_area": 800
                    }
                },
                "color": {
                    "value": "#64ffda"
                },
                "shape": {
                    "type": "circle",
                    "stroke": {
                        "width": 0,
                        "color": "#000000"
                    },
                    "polygon": {
                        "nb_sides": 5
                    }
                },
                "opacity": {
                    "value": 0.5,
                    "random": false,
                    "anim": {
                        "enable": false,
                        "speed": 1,
                        "opacity_min": 0.1,
                        "sync": false
                    }
                },
                "size": {
                    "value": 3,
                    "random": true,
                    "anim": {
                        "enable": false,
                        "speed": 40,
                        "size_min": 0.1,
                        "sync": false
                    }
                },
                "line_linked": {
                    "enable": true,
                    "distance": 150,
                    "color": "#64ffda",
                    "opacity": 0.4,
                    "width": 1
                },
                "move": {
                    "enable": true,
                    "speed": 6,
                    "direction": "none",
                    "random": false,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false,
                    "attract": {
                        "enable": false,
                        "rotateX": 600,
                        "rotateY": 1200
                    }
                }
            },
            "interactivity": {
                "detect_on": "window",
                "events": {
                    "onhover": {
                        "enable": true,
                        "mode": "repulse"
                    },
                    "onclick": {
                        "enable": true,
                        "mode": "push"
                    },
                    "resize": true
                },
                "modes": {
                    "grab": {
                        "distance": 400,
                        "line_linked": {
                            "opacity": 1
                        }
                    },
                    "bubble": {
                        "distance": 400,
                        "size": 40,
                        "duration": 2,
                        "opacity": 8,
                        "speed": 3
                    },
                    "repulse": {
                        "distance": 200,
                        "duration": 0.4
                    },
                    "push": {
                        "particles_nb": 4
                    },
                    "remove": {
                        "particles_nb": 2
                    }
                }
            },
            "retina_detect": true
        });
    }
}
