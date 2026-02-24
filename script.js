const loginContainer = document.getElementById('login-container');
const signupContainer = document.getElementById('signup-container');
const homeContainer = document.getElementById('home-container');

const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');

const showSignupLink = document.getElementById('show-signup');
const showLoginLink = document.getElementById('show-login');
const logoutBtn = document.getElementById('logout-btn');

const userNameSpan = document.getElementById('user-name');


const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


showSignupLink.addEventListener('click', () => {
    loginContainer.classList.add('hidden');
    signupContainer.classList.remove('hidden');
    clearFormErrors('signup');
});

showLoginLink.addEventListener('click', () => {
    signupContainer.classList.add('hidden');
    loginContainer.classList.remove('hidden');
    clearFormErrors('login');
});


logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('currentUser');
    homeContainer.classList.add('hidden');
    loginContainer.classList.remove('hidden');
    clearFormErrors('login');
});


function checkLoginStatus() {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        showHomePage(currentUser);
    }
}


function showHomePage(userEmail) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === userEmail);
    
    if (user) {
        userNameSpan.textContent = user.name;
        loginContainer.classList.add('hidden');
        signupContainer.classList.add('hidden');
        homeContainer.classList.remove('hidden');
    }
}


function clearFormErrors(formType) {
    const errorElements = document.querySelectorAll(`#${formType}-form .error-message`);
    errorElements.forEach(element => {
        element.style.display = 'none';
        element.textContent = '';
    });
}


function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}


function hideError(elementId) {
    const errorElement = document.getElementById(elementId);
    errorElement.style.display = 'none';
}


signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
   
    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm-password').value;
    
    
    clearFormErrors('signup');
    
    let isValid = true;
    
    
    if (name.length < 2) {
        showError('signup-name-error', 'Name must be at least 2 characters long');
        isValid = false;
    }
    
   
    if (!emailRegex.test(email)) {
        showError('signup-email-error', 'Please enter a valid email address');
        isValid = false;
    }
    
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find(user => user.email === email)) {
        showError('signup-email-error', 'This email is already registered. Please use a different email.');
        isValid = false;
    }
    

    if (password.length < 6) {
        showError('signup-password-error', 'Password must be at least 6 characters long');
        isValid = false;
    }
    
    
    if (password !== confirmPassword) {
        showError('signup-confirm-password-error', 'Passwords do not match');
        isValid = false;
    }
    
    
    if (isValid) {
       
        const newUser = {
            name,
            email,
            password 
        };
        
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        
        
        localStorage.setItem('currentUser', email);
        
       
        alert('Registration successful! Please login with your credentials.');
        signupContainer.classList.add('hidden');
        loginContainer.classList.remove('hidden');
        signupForm.reset();
    }
});


loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    
    
    clearFormErrors('login');
    
    let isValid = true;
    
   
    if (!emailRegex.test(email)) {
        showError('login-email-error', 'Please enter a valid email address');
        isValid = false;
    }
    
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email);
    
    if (!user) {
        showError('login-email-error', 'No account found with this email');
        isValid = false;
    } else if (user.password !== password) {
        showError('login-password-error', 'Incorrect password');
        isValid = false;
    }
    
    
    if (isValid) {
        
        localStorage.setItem('currentUser', email);
        showHomePage(email);
        loginForm.reset();
    }
});


document.getElementById('signup-name').addEventListener('input', function() {
    if (this.value.trim().length >= 2) {
        hideError('signup-name-error');
    }
});

document.getElementById('signup-email').addEventListener('input', function() {
    if (emailRegex.test(this.value.trim())) {
        hideError('signup-email-error');
    }
});

document.getElementById('signup-password').addEventListener('input', function() {
    if (this.value.length >= 6) {
        hideError('signup-password-error');
    }
});

document.getElementById('signup-confirm-password').addEventListener('input', function() {
    const password = document.getElementById('signup-password').value;
    if (this.value === password) {
        hideError('signup-confirm-password-error');
    }
});


document.getElementById('login-email').addEventListener('input', function() {
    if (emailRegex.test(this.value.trim())) {
        hideError('login-email-error');
    }
});

document.getElementById('login-password').addEventListener('input', function() {
    hideError('login-password-error');
});


document.addEventListener('DOMContentLoaded', checkLoginStatus);