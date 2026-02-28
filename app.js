// DOM Elements
const loginBtn = document.getElementById('login-btn');
const modalOverlay = document.getElementById('modal-overlay');
const closeBtn = document.getElementById('close-btn');
const switchToSignup = document.getElementById('switch-to-signup');
const switchToLogin = document.getElementById('switch-to-login');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const modalTitle = document.getElementById('modal-title');

// Open Modal (Login Button Click)
loginBtn.addEventListener('click', () => {
    modalOverlay.classList.add('active');
    showLoginForm();
});

// Close Modal (X button click)
closeBtn.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
});

// Close Modal (Click outside)
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
    }
});

// Switch to Sign Up
switchToSignup.addEventListener('click', (e) => {
    e.preventDefault();
    showSignupForm();
});

// Switch to Login
switchToLogin.addEventListener('click', (e) => {
    e.preventDefault();
    showLoginForm();
});

// Functions to toggle forms
function showSignupForm() {
    loginForm.classList.add('hidden');
    signupForm.classList.remove('hidden');
    modalTitle.innerText = 'Create Account';
}

function showLoginForm() {
    signupForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
    modalTitle.innerText = 'Welcome Back';
}

// Form Submit (Demo ke liye)
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Login Successful!');
    modalOverlay.classList.remove('active');
});

signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Account Created Successfully!');
    modalOverlay.classList.remove('active');
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});