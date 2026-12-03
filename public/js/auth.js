const API_URL = '/api';

// --- 1. LOGIN PAGE LOGIC ---
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  const studentBtn = document.getElementById('studentLoginBtn');
  const adminBtn = document.getElementById('adminLoginBtn');
  const submitBtn = document.getElementById('submitBtn');
  const emailInput = document.getElementById('email');

  // Toggle Logic
  studentBtn.addEventListener('click', () => {
    studentBtn.classList.add('active');
    adminBtn.classList.remove('active');
    submitBtn.textContent = 'Login as Student';
    emailInput.value = '';
  });

  adminBtn.addEventListener('click', () => {
    adminBtn.classList.add('active');
    studentBtn.classList.remove('active');
    submitBtn.textContent = 'Login as Admin';
    emailInput.value = 'admin@example.com'; // Auto-fill admin email
  });

  // Submit Logic
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: emailInput.value, password: document.getElementById('password').value })
    });
    const data = await res.json();
    if (res.ok) { 
      localStorage.setItem('token', data.token); 
      localStorage.setItem('user', JSON.stringify(data)); 
      window.location.href = 'index.html'; 
    } else { 
      document.getElementById('message').textContent = data.message; 
    }
  });
}

// --- 2. REGISTER PAGE LOGIC ---
const registerForm = document.getElementById('registerForm');
if (registerForm) {
  const studentBtn = document.getElementById('studentRegBtn');
  const adminBtn = document.getElementById('adminRegBtn');
  const submitBtn = document.getElementById('regSubmitBtn');
  const emailInput = document.getElementById('email');
  let isAdminRegistration = false;

  // Toggle Logic
  studentBtn.addEventListener('click', () => {
    studentBtn.classList.add('active');
    adminBtn.classList.remove('active');
    submitBtn.textContent = 'Register as Student';
    emailInput.value = '';
    isAdminRegistration = false;
  });

  adminBtn.addEventListener('click', () => {
    adminBtn.classList.add('active');
    studentBtn.classList.remove('active');
    submitBtn.textContent = 'Register as Admin';
    emailInput.value = 'admin@example.com'; // Auto-fill admin email
    isAdminRegistration = true;
  });

  // Submit Logic
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        name: document.getElementById('name').value, 
        email: emailInput.value, 
        password: document.getElementById('password').value,
        isAdmin: isAdminRegistration 
      })
    });
    const data = await res.json();
    if (res.ok) { 
      localStorage.setItem('token', data.token); 
      localStorage.setItem('user', JSON.stringify(data)); 
      window.location.href = 'index.html'; 
    } else { 
      document.getElementById('message').textContent = data.message; 
    }
  });
}