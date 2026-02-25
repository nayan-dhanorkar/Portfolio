const API_BASE_URL = '/api';

// Auth State
let token = localStorage.getItem('jwt_token');

// Immediate alert to confirm file load
// alert("Admin Script Loaded!"); // Commented out to be less annoying, but good for debug if needed

document.addEventListener('DOMContentLoaded', () => {
    console.log("Admin Panel Loaded - v3");
    checkAuth();

    // Login
    const loginForm = document.getElementById('login-form');
    if (loginForm) loginForm.addEventListener('submit', handleLogin);

    // Logout
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);

    // Forms
    const skillForm = document.getElementById('skill-form');
    if (skillForm) {
        console.log("Skill Form found");
        skillForm.addEventListener('submit', addSkill);
    }

    const projectForm = document.getElementById('project-form');
    if (projectForm) {
        console.log("Project Form found");
        projectForm.addEventListener('submit', addProject);
    }

    const showcaseForm = document.getElementById('showcase-form');
    if (showcaseForm) {
        console.log("Showcase Form found");
        showcaseForm.addEventListener('submit', addShowcase);
    } else {
        console.error("Showcase Form NOT found");
    }
});

function checkAuth() {
    if (token) {
        document.getElementById('login-section').classList.add('hidden');
        document.getElementById('dashboard-section').classList.remove('hidden');
        document.getElementById('logout-btn').classList.remove('hidden');
        loadAdminData();
    } else {
        document.getElementById('login-section').classList.remove('hidden');
        document.getElementById('dashboard-section').classList.add('hidden');
        document.getElementById('logout-btn').classList.add('hidden');
    }
}

async function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        if (response.ok) {
            const data = await response.json();
            token = data.token;
            localStorage.setItem('jwt_token', token);
            checkAuth();
        } else {
            document.getElementById('login-error').style.display = 'block';
        }
    } catch (error) {
        console.error('Login error:', error);
    }
}

function handleLogout() {
    localStorage.removeItem('jwt_token');
    token = null;
    checkAuth();
}

function authHeader() {
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    };
}

// Data Loading
async function loadAdminData() {
    loadSkills();
    loadShowcases();
    loadProjects();
}

async function loadSkills() {
    const res = await fetch(`${API_BASE_URL}/skills`);
    const skills = await res.json();
    const list = document.getElementById('admin-skills-list');
    list.innerHTML = '';
    skills.forEach(skill => {
        const div = document.createElement('div');
        div.className = 'item-row';
        div.innerHTML = `
            <span>${skill.name}</span>
            <button class="delete-btn" onclick="deleteSkill(${skill.id})">Delete</button>
        `;
        list.appendChild(div);
    });
}

async function loadShowcases() {
    const res = await fetch(`${API_BASE_URL}/public/showcase`);
    const showcases = await res.json();
    const list = document.getElementById('admin-showcase-list');
    list.innerHTML = '';
    showcases.forEach(item => {
        const div = document.createElement('div');
        div.className = 'item-row';
        div.innerHTML = `
            <span>${item.title}</span>
            <button class="delete-btn" onclick="deleteShowcase(${item.id})">Delete</button>
        `;
        list.appendChild(div);
    });
}

async function loadProjects() {
    const res = await fetch(`${API_BASE_URL}/projects`);
    const projects = await res.json();
    const list = document.getElementById('admin-projects-list');
    list.innerHTML = '';
    projects.forEach(project => {
        const div = document.createElement('div');
        div.className = 'item-row';
        div.innerHTML = `
            <span>${project.title}</span>
            <button class="delete-btn" onclick="deleteProject(${project.id})">Delete</button>
        `;
        list.appendChild(div);
    });
}

// Actions
async function addShowcase(e) {
    e.preventDefault();
    console.log("Submitting Showcase...");

    // UI Feedback
    const btn = document.querySelector('#showcase-form button');
    const originalText = btn.innerText;
    btn.innerText = "Adding...";
    btn.disabled = true;

    try {
        const showcase = {
            title: document.getElementById('showcase-title').value,
            description: document.getElementById('showcase-desc').value,
            imageUrl: document.getElementById('showcase-img').value,
            buttonText: document.getElementById('showcase-btn-text').value,
            buttonLink: document.getElementById('showcase-btn-link').value
        };

        const res = await fetch(`${API_BASE_URL}/admin/showcase`, {
            method: 'POST',
            headers: authHeader(),
            body: JSON.stringify(showcase)
        });

        if (res.ok) {
            document.getElementById('showcase-form').reset();
            loadShowcases();
            alert("Showcase Added Successfully!");
        } else {
            if (res.status === 401) {
                alert("Session expired. Please login again.");
                handleLogout();
                return;
            }
            const errText = await res.text();
            alert(`Failed to add showcase. Status: ${res.status}. Error: ${errText}`);
            console.error('Add Showcase Error:', res.status, errText);
        }
    } catch (err) {
        console.error("Submission Error:", err);
        alert("An error occurred: " + err.message);
    } finally {
        btn.innerText = originalText;
        btn.disabled = false;
    }
}

async function addSkill(e) {
    e.preventDefault();
    const skill = {
        name: document.getElementById('skill-name').value
    };

    const res = await fetch(`${API_BASE_URL}/skills`, {
        method: 'POST',
        headers: authHeader(),
        body: JSON.stringify(skill)
    });

    if (res.ok) {
        document.getElementById('skill-form').reset();
        loadSkills();
    } else {
        if (res.status === 401) {
            alert("Session expired. Please login again.");
            handleLogout();
            return;
        }
        const errText = await res.text();
        alert(`Failed to add skill. Status: ${res.status}. Error: ${errText}`);
        console.error('Add Skill Error:', res.status, errText);
    }
}

async function addProject(e) {
    e.preventDefault();
    const project = {
        title: document.getElementById('project-title').value,
        description: document.getElementById('project-desc').value,
        techStack: document.getElementById('project-tech').value,
        imageUrl: document.getElementById('project-img').value,
        repoUrl: document.getElementById('project-repo').value,
        demoUrl: document.getElementById('project-demo').value
    };

    const res = await fetch(`${API_BASE_URL}/projects`, {
        method: 'POST',
        headers: authHeader(),
        body: JSON.stringify(project)
    });

    if (res.ok) {
        document.getElementById('project-form').reset();
        loadProjects();
    } else {
        if (res.status === 401) {
            alert("Session expired. Please login again.");
            handleLogout();
            return;
        }
        alert('Failed to add project');
    }
}

async function deleteShowcase(id) {
    if (!confirm('Delete this showcase?')) return;
    const res = await fetch(`${API_BASE_URL}/admin/showcase/${id}`, {
        method: 'DELETE',
        headers: authHeader()
    });
    if (res.ok) loadShowcases();
}

async function deleteSkill(id) {
    if (!confirm('Are you sure?')) return;
    const res = await fetch(`${API_BASE_URL}/skills/${id}`, {
        method: 'DELETE',
        headers: authHeader()
    });
    if (res.ok) loadSkills();
}

async function deleteProject(id) {
    if (!confirm('Are you sure?')) return;
    const res = await fetch(`${API_BASE_URL}/projects/${id}`, {
        method: 'DELETE',
        headers: authHeader()
    });
    if (res.ok) loadProjects();
}

// Expose delete functions to global scope
window.deleteSkill = deleteSkill;
window.deleteShowcase = deleteShowcase;
window.deleteProject = deleteProject;
