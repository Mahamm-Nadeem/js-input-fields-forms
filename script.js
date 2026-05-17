// --- Task 1: Live text display ---
const liveInput = document.getElementById('liveInput');
const liveDisplay = document.getElementById('liveDisplay');

liveInput.addEventListener('input', (event) => {
    liveDisplay.textContent = event.target.value;
});

// --- Task 2: Change input background color on focus ---
const focusInput = document.getElementById('focusInput');

focusInput.addEventListener('focus', () => {
    focusInput.classList.add('focus-active');
});

focusInput.addEventListener('blur', () => {
    focusInput.classList.remove('focus-active');
});

// --- Task 3: Show alert when input loses focus (blur event) ---
const blurInput = document.getElementById('blurInput');

blurInput.addEventListener('blur', () => {
    alert('Input element lost focus (Blur event triggered)!');
});

// --- Task 4: Create login form and display username/password in console ---
const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');

loginForm.addEventListener('submit', (event) => {
    event.preventDefault(); 
    
    console.log('--- Login Form Submission ---');
    console.log('Username:', usernameInput.value);
    console.log('Password:', passwordInput.value);
    alert('Logged in successfully! Check console for details.');
});

// --- Task 5: Create button that clears all input fields ---
const clearBtn = document.getElementById('clearBtn');

clearBtn.addEventListener('click', () => {
    liveInput.value = '';
    liveDisplay.textContent = '';
    focusInput.value = '';
    blurInput.value = '';
    usernameInput.value = '';
    passwordInput.value = '';
    
    console.log('All input fields have been cleared.');
});