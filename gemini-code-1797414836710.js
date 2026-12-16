let isLoginMode = true;

// পেজ লোড হলে চেক করবে ইউজার আগে থেকে লগইন করা আছে কি না
window.onload = function() {
    const loggedInUser = localStorage.getItem('currentUser');
    if (loggedInUser) {
        showDashboard(loggedInUser);
    }
};

// লগইন এবং রেজিস্টার মোড পরিবর্তন
function toggleAuthMode() {
    isLoginMode = !isLoginMode;
    document.getElementById('auth-title').innerText = isLoginMode ? 'লগইন করুন' : 'রেজিস্টার করুন';
    document.getElementById('auth-btn').innerText = isLoginMode ? 'লগইন' : 'রেজিস্টার';
    document.getElementById('toggle-text').innerHTML = isLoginMode 
        ? 'অ্যাকাউন্ট নেই? <span onclick="toggleAuthMode()">রেজিস্টার করুন</span>' 
        : 'অ্যাকাউন্ট আছে? <span onclick="toggleAuthMode()">লগইন করুন</span>';
    document.getElementById('auth-error').innerText = '';
}

// লগইন বা রেজিস্টার হ্যান্ডেল করা
function handleAuth() {
    const user = document.getElementById('username').value.trim();
    const pass = document.getElementById('password').value.trim();
    const errorEl = document.getElementById('auth-error');

    if (!user || !pass) {
        errorEl.innerText = 'ইউজারনেম এবং পাসওয়ার্ড দিন!';
        return;
    }

    let users = JSON.parse(localStorage.getItem('users')) || {};

    if (isLoginMode) {
        if (users[user] && users[user] === pass) {
            localStorage.setItem('currentUser', user);
            showDashboard(user);
        } else {
            errorEl.innerText = 'ভুল ইউজারনেম বা পাসওয়ার্ড!';
        }
    } else {
        if (users[user]) {
            errorEl.innerText = 'এই ইউজারনেমটি ইতিমধ্যে নেওয়া হয়েছে!';
        } else {
            users[user] = pass;
            localStorage.setItem('users', JSON.stringify(users));
            alert('রেজিস্ট্রেশন সফল! এখন লগইন করুন।');
            toggleAuthMode();
        }
    }
}

// ড্যাশবোর্ড দেখানো এবং টুলস লোড করা
function showDashboard(username) {
    document.getElementById('auth-container').classList.add('hidden');
    document.getElementById('dashboard-container').classList.remove('hidden');
    document.getElementById('welcome-user').innerText = `স্বাগতম, ${username}`;
    loadTools();
}

function loadTools() {
    const grid = document.getElementById('tools-grid');
    grid.innerHTML = '';

    if (availableTools.length === 0) {
        grid.innerHTML = '<p>এখনো কোনো টুল যোগ করা হয়নি। গিটহাবে টুল আপলোড করলে এখানে দেখা যাবে!</p>';
        return;
    }

    availableTools.forEach(tool => {
        const card = document.createElement('div');
        card.className = 'tool-card';
        card.innerHTML = `<h3>${tool.name}</h3><p>${tool.desc}</p>`;
        card.onclick = () => openTool(tool.file);
        grid.appendChild(card);
    });
}

function openTool(fileUrl) {
    document.getElementById('tools-grid').classList.add('hidden');
    document.getElementById('tool-viewer').classList.remove('hidden');
    document.getElementById('tool-frame').src = fileUrl;
}

function closeTool() {
    document.getElementById('tool-viewer').classList.add('hidden');
    document.getElementById('tools-grid').classList.remove('hidden');
    document.getElementById('tool-frame').src = '';
}

function logout() {
    localStorage.removeItem('currentUser');
    location.reload();
}