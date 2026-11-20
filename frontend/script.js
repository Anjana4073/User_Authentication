const loginForm = document.getElementById('loginForm');

const loginSection = document.getElementById('loginSection');
const dashboardSection = document.getElementById('dashboardSection');

const message = document.getElementById('message');
const welcome = document.getElementById('welcome');

const logoutBtn = document.getElementById('logoutBtn');

// Login
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    try {
        const response = await fetch('/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username,
                password
            })
        });

        const data = await response.json();

        if (response.ok) {
            message.textContent = '';

            loginSection.style.display = 'none';
            dashboardSection.style.display = 'block';

            await loadDashboard();
                } else {
        message.textContent = data.message;
    }

} catch (error) {
    message.textContent = 'Server error';
}
});

// Load dashboard
async function loadDashboard() {
    const response = await fetch('/dashboard');

    if (response.ok) {
        const data = await response.json();

        welcome.textContent = `Welcome, ${data.username}!`;
    }
}

// Logout
logoutBtn.addEventListener('click', async () => {
    const response = await fetch('/logout', {
        method: 'POST'
    });

    if (response.ok) {
        dashboardSection.style.display = 'none';
        loginSection.style.display = 'block';

        loginForm.reset();
        message.textContent = '';
    }
});