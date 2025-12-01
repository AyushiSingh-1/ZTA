document.addEventListener('DOMContentLoaded', () => {
    const authContainer = document.getElementById('auth-container');
    const currentPath = window.location.pathname;
    const isLoginPage = currentPath.includes('login.html') || currentPath === '/';
    const isRegisterPage = currentPath.includes('register.html');
    const isMfaPage = currentPath.includes('mfa.html');

    // Create floating background elements
    createFloatingElements();

    // Function to create floating animated elements
    function createFloatingElements() {
        const container = document.querySelector('.floating-container');
        if (!container) return;
        
        for (let i = 0; i < 20; i++) {
            const element = document.createElement('div');
            element.className = 'floating-element';
            element.style.width = `${Math.random() * 8 + 4}px`;
            element.style.height = element.style.width;
            element.style.left = `${Math.random() * 100}%`;
            element.style.top = `${Math.random() * 100}%`;
            element.style.animationDelay = `${Math.random() * 5}s`;
            element.style.animationDuration = `${Math.random() * 10 + 10}s`;
            element.style.animation = 'float infinite ease-in-out';
            container.appendChild(element);
        }
    }

    // --- SVG Icons ---
    const ICONS = {
        user: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
        lock: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
        mail: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`,
        shield: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
        eye: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
        eyeOff: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>`,
        sparkles: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>`,
        arrowRight: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    };

    // --- Template for Input Field ---
    const createInputField = (id, type, placeholder, icon, hasToggle = false) => `
        <div class="relative flex items-center">
            <span class="absolute left-4 text-slate-400">${icon}</span>
            <input id="${id}" type="${type}" placeholder="${placeholder}" class="w-full py-3 pl-12 ${hasToggle ? 'pr-12' : 'pr-4'} text-slate-200 bg-gray-900/50 rounded-lg border-2 border-gray-700 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition">
            ${hasToggle ? `<button type="button" id="${id}-toggle" class="absolute right-4 text-slate-400 hover:text-slate-200 transition">${ICONS.eye}</button>` : ''}
        </div>
    `;

    // --- Login Form Template ---
    const loginFormTemplate = `
        <div class="animate-fade-in card-flip" id="login-form-container">
            <div class="text-center mb-8 scale-in">
                <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 to-pink-600 mb-4 logo-rotate">
                    ${ICONS.sparkles}
                </div>
                <h1 class="text-3xl font-bold text-white mb-2">FortiTrust</h1>
                <h2 class="text-xl font-bold text-white">Welcome Back!</h2>
                <p class="text-white/80 mt-2">Sign in to continue</p>
            </div>
            <form id="login-form" class="space-y-6">
                ${createInputField('username', 'text', 'Username', ICONS.user)}
                ${createInputField('password', 'password', 'Password', ICONS.lock, true)}
                <div id="error-message" class="text-red-400 text-sm text-center"></div>
                <button type="submit" id="login-submit" class="w-full bg-gradient-to-r from-violet-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:from-violet-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-500 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2">
                    <span>Login</span>
                    ${ICONS.arrowRight}
                </button>
            </form>
            <p class="text-center text-slate-400 mt-8">
                Don't have an account? <a href="register.html" class="font-semibold text-violet-400 hover:text-violet-300 transition">Register</a>
            </p>
        </div>
    `;
   
    // --- MFA Form Template (Admin Login) ---
    const mfaFormTemplate = `
        <div class="animate-fade-in card-flip" id="mfa-form-container">
            <div class="text-center mb-8 scale-in">
                <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 to-pink-600 mb-4 logo-rotate">
                    ${ICONS.shield}
                </div>
                <h1 class="text-3xl font-bold text-white mb-2">FortiTrust</h1>
                <h2 class="text-xl font-bold text-white">Two-Factor Authentication</h2>
                <p class="text-white/80 mt-2">Enter the code from your authenticator app</p>
            </div>
            <form id="mfa-form" class="space-y-6">
                ${createInputField('mfa', 'text', '6-digit code', ICONS.shield)}
                <div id="error-message" class="text-red-400 text-sm text-center"></div>
                <button type="submit" id="mfa-submit" class="w-full bg-gradient-to-r from-violet-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:from-violet-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-500 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2">
                    <span>Verify Code</span>
                    ${ICONS.arrowRight}
                </button>
            </form>
        </div>
    `;

    // --- Register OTP Form Template ---
    const registerOtpFormTemplate = `
        <div class="animate-fade-in card-flip" id="register-otp-form-container">
            <div class="text-center mb-8 scale-in">
                <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 to-pink-600 mb-4 logo-rotate">
                    ${ICONS.shield}
                </div>
                <h1 class="text-3xl font-bold text-white mb-2">FortiTrust</h1>
                <h2 class="text-xl font-bold text-white">Verify Your Account</h2>
                <p class="text-white/80 mt-2" id="otp-email-message">OTP sent to your email</p>
            </div>
            <form id="register-otp-form" class="space-y-6">
                ${createInputField('otp', 'text', '6-digit OTP', ICONS.shield)}
                <p class="text-xs text-slate-500">Default OTP: 123456</p>
                <div id="error-message" class="text-red-400 text-sm text-center"></div>
                <button type="submit" id="otp-submit" class="w-full bg-gradient-to-r from-violet-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:from-violet-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-500 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2">
                    <span>Verify OTP</span>
                    ${ICONS.arrowRight}
                </button>
            </form>
        </div>
    `;

    // --- Register Form Template ---
    const registerFormTemplate = `
        <div class="animate-fade-in card-flip">
            <div class="text-center mb-8 scale-in">
                <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 to-pink-600 mb-4 logo-rotate">
                    ${ICONS.sparkles}
                </div>
                <h1 class="text-3xl font-bold text-white mb-2">FortiTrust</h1>
                <h2 class="text-xl font-bold text-white">Create Account</h2>
                <p class="text-white/80 mt-2">Get started with a new account</p>
            </div>
            <form id="register-form" class="space-y-4">
                ${createInputField('reg-username', 'text', 'Username', ICONS.user)}
                <div id="username-error" class="text-red-400 text-xs px-1"></div>
               
                ${createInputField('reg-email', 'email', 'Email', ICONS.mail)}
                <div id="email-error" class="text-red-400 text-xs px-1"></div>
               
                ${createInputField('reg-password', 'password', 'Password', ICONS.lock, true)}
                <div id="password-error" class="text-red-400 text-xs px-1"></div>
               
                <div class="w-full mt-2">
                    <div class="flex h-2 overflow-hidden rounded-full bg-gray-700">
                        <div id="strength-bar" class="transition-all duration-300"></div>
                    </div>
                    <p id="strength-text" class="text-right text-sm text-slate-400 mt-1"></p>
                </div>
               
                ${createInputField('confirm-password', 'password', 'Confirm Password', ICONS.lock, true)}
                <div id="confirm-password-error" class="text-red-400 text-xs px-1"></div>
               
                <div>
                    <label class="text-sm font-medium text-slate-300 mb-2 block">Select Role</label>
                    <div class="flex space-x-4" id="role-selection">
                        <button type="button" data-role="User" class="role-btn flex-1 py-2 px-4 rounded-lg border-2 transition-all role-btn-active">User</button>
                        <button type="button" data-role="Guest" class="role-btn flex-1 py-2 px-4 rounded-lg border-2 transition-all bg-gray-900/50 border-gray-700 text-slate-400 hover:border-gray-600">Guest</button>
                    </div>
                </div>
               
                <button type="submit" id="register-submit" class="w-full bg-gradient-to-r from-violet-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:from-violet-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-500 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2 mt-4">
                    <span>Register</span>
                    ${ICONS.arrowRight}
                </button>
            </form>
            <p class="text-center text-slate-400 mt-6">
                Already have an account? <a href="login.html" class="font-semibold text-violet-400 hover:text-violet-300 transition">Login</a>
            </p>
        </div>
    `;
   
    // --- Success Message Template (for Login) ---
    const successTemplate = (message) => `
        <div class="text-center p-8 animate-fade-in card-flip">
            <div class="text-center mb-8">
                <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 to-pink-600 mb-4">
                    ${ICONS.sparkles}
                </div>
                <h1 class="text-3xl font-bold text-white mb-2">FortiTrust</h1>
                <h2 class="text-xl font-bold text-white mb-4">Success!</h2>
                <p class="text-white/80 mb-4">${message}</p>
            </div>
            <div class="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-900/30 mb-6">
                <svg class="w-10 h-10 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path class="checkmark-path" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
            </div>
            <p class="text-white">You are now logged in!</p>
        </div>
    `;

    // --- Success Registration Template (with Go to Login button) ---
    const successRegistrationTemplate = (message) => `
        <div class="text-center p-8 animate-fade-in card-flip">
            <div class="text-center mb-8">
                <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 to-pink-600 mb-4">
                    ${ICONS.sparkles}
                </div>
                <h1 class="text-3xl font-bold text-white mb-2">FortiTrust</h1>
                <h2 class="text-xl font-bold text-white mb-4">Success!</h2>
                <p class="text-white/80 mb-4">${message}</p>
            </div>
            <div class="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-900/30 mb-6">
                <svg class="w-10 h-10 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path class="checkmark-path" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
            </div>
            <p class="text-white mb-6">Account created successfully! Please login to continue.</p>
            <button onclick="window.location.href='login.html'" class="w-full bg-gradient-to-r from-violet-600 to-pink-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-violet-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-500 transition-all duration-300 flex items-center justify-center gap-2">
                <span>Go to Login</span>
                ${ICONS.arrowRight}
            </button>
        </div>
    `;

    // --- Loading Spinner ---
    const spinner = `<div class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>`;

    // --- UTILITY FUNCTIONS ---
    const showLoading = (button) => {
        button.disabled = true;
        button.innerHTML = spinner;
    };

    const hideLoading = (button, text, icon = ICONS.arrowRight) => {
        button.disabled = false;
        button.innerHTML = `<span>${text}</span>${icon}`;
    };
   
    const togglePasswordVisibility = (inputId, toggleButton) => {
        const input = document.getElementById(inputId);
        if (input.type === 'password') {
            input.type = 'text';
            toggleButton.innerHTML = ICONS.eyeOff;
        } else {
            input.type = 'password';
            toggleButton.innerHTML = ICONS.eye;
        }
    };

    function createFloatingElements() {
        const container = document.getElementById('floating-elements');
        if (!container) return;

        // Add gradient orbs
        container.innerHTML += '<div class="gradient-orb gradient-orb-1"></div>';
        container.innerHTML += '<div class="gradient-orb gradient-orb-2"></div>';

        // Add floating elements
        for (let i = 0; i < 20; i++) {
            const elem = document.createElement('div');
            elem.className = 'floating-element';
            const size = 4 + Math.random() * 8;
            elem.style.width = `${size}px`;
            elem.style.height = `${size}px`;
            elem.style.left = `${Math.random() * 100}%`;
            elem.style.top = `${Math.random() * 100}%`;
            elem.style.animationDuration = `${10 + Math.random() * 10}s`;
            elem.style.animationDelay = `${Math.random() * 5}s`;
            elem.style.animation = `float ${10 + Math.random() * 10}s ease-in-out infinite`;
            elem.style.animationDelay = `${Math.random() * 5}s`;
            container.appendChild(elem);
        }
    }

    // --- LOGIN PAGE LOGIC ---
    if (isLoginPage) {
        authContainer.innerHTML = loginFormTemplate;
        const loginForm = document.getElementById('login-form');
        const passwordToggle = document.getElementById('password-toggle');
        const errorMessage = document.getElementById('error-message');
        const submitButton = document.getElementById('login-submit');

        passwordToggle.addEventListener('click', () => togglePasswordVisibility('password', passwordToggle));

        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
           
            errorMessage.textContent = '';
            errorMessage.classList.remove('animate-shake');
            showLoading(submitButton);

            setTimeout(() => {
                // Special case for hardcoded admin - redirect to MFA page
                if (username === 'admin' && password === 'password123') {
                    window.location.href = 'mfa.html?type=admin';
                    return;
                }

                // Check registered users from localStorage
                const users = JSON.parse(localStorage.getItem('users')) || [];
                const foundUser = users.find(user => user.username === username && user.password === password);

                if (foundUser) {
                    localStorage.setItem('currentUser', JSON.stringify(foundUser));
                    authContainer.innerHTML = successTemplate(`Welcome back, ${username}!`);
                    setTimeout(() => {
                        if (foundUser.role === 'User') {
                            window.location.href = 'dashboard-user.html';
                        } else if (foundUser.role === 'Guest') {
                            window.location.href = 'dashboard-guest.html';
                        }
                    }, 2000);
                } else {
                    errorMessage.textContent = 'Invalid username or password.';
                    errorMessage.classList.add('animate-shake');
                    hideLoading(submitButton, 'Login');
                }
            }, 1500);
        });
    }

    // --- MFA PAGE LOGIC ---
    if (isMfaPage) {
        const urlParams = new URLSearchParams(window.location.search);
        const mfaType = urlParams.get('type');
        const pendingUsername = sessionStorage.getItem('pendingUsername');

        if (mfaType === 'admin') {
            // Admin MFA
            authContainer.innerHTML = mfaFormTemplate;
            setupAdminMfaForm();
        } else if (mfaType === 'register' && pendingUsername) {
            // Registration OTP
            authContainer.innerHTML = registerOtpFormTemplate;
            setupRegisterOtpForm();
        } else {
            window.location.href = 'login.html';
        }
    }

    function setupAdminMfaForm() {
        const mfaForm = document.getElementById('mfa-form');
        const submitButton = document.getElementById('mfa-submit');
        const errorMessage = document.getElementById('error-message');

        mfaForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const mfaCode = document.getElementById('mfa').value;
            errorMessage.textContent = '';
            errorMessage.classList.remove('animate-shake');
            showLoading(submitButton);

            setTimeout(() => {
                if (mfaCode === '123456') {
                    localStorage.setItem('currentUser', JSON.stringify({ username: 'admin', role: 'Admin' }));
                    authContainer.innerHTML = successTemplate('MFA verified! Welcome, Admin.');
                    setTimeout(() => {
                        window.location.href = 'dashboard_admin.html';
                    }, 2000);
                } else {
                    errorMessage.textContent = 'Invalid MFA code.';
                    errorMessage.classList.add('animate-shake');
                    hideLoading(submitButton, 'Verify Code');
                }
            }, 1500);
        });
    }

    function setupRegisterOtpForm() {
        // Display email in OTP message
        const pendingEmail = sessionStorage.getItem('pendingEmail');
        const otpEmailMessage = document.getElementById('otp-email-message');
        if (pendingEmail && otpEmailMessage) {
            otpEmailMessage.textContent = `OTP sent to ${pendingEmail}`;
        }
        
        const otpForm = document.getElementById('register-otp-form');
        const submitButton = document.getElementById('otp-submit');
        const errorMessage = document.getElementById('error-message');
        const otpInput = document.getElementById('otp');

        otpInput.setAttribute('maxlength', '6');

        otpForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const otpCode = otpInput.value;
            errorMessage.textContent = '';
            errorMessage.classList.remove('animate-shake');
            showLoading(submitButton);

            setTimeout(() => {
                if (otpCode === '123456') {
                    // Get pending user data from sessionStorage
                    const pendingUsername = sessionStorage.getItem('pendingUsername');
                    const pendingPassword = sessionStorage.getItem('pendingPassword');
                    const pendingRole = sessionStorage.getItem('pendingRole');

                    // Save to localStorage
                    const users = JSON.parse(localStorage.getItem('users')) || [];
                    users.push({ 
                        username: pendingUsername, 
                        password: pendingPassword, 
                        role: pendingRole 
                    });
                    localStorage.setItem('users', JSON.stringify(users));

                    // Clear session storage
                    sessionStorage.removeItem('pendingUsername');
                    sessionStorage.removeItem('pendingEmail');
                    sessionStorage.removeItem('pendingPassword');
                    sessionStorage.removeItem('pendingRole');

                    // Show success with login button
                    authContainer.innerHTML = successRegistrationTemplate(`Welcome, ${pendingUsername}!`);
                } else {
                    errorMessage.textContent = 'Invalid OTP code.';
                    errorMessage.classList.add('animate-shake');
                    hideLoading(submitButton, 'Verify OTP');
                }
            }, 1500);
        });
    }

    // --- REGISTER PAGE LOGIC ---
    if (isRegisterPage) {
        authContainer.innerHTML = registerFormTemplate;
        const registerForm = document.getElementById('register-form');
        const passwordInput = document.getElementById('reg-password');
        const passwordToggle = document.getElementById('reg-password-toggle');
        const confirmPasswordToggle = document.getElementById('confirm-password-toggle');
        const strengthBar = document.getElementById('strength-bar');
        const strengthText = document.getElementById('strength-text');
        const roleSelection = document.getElementById('role-selection');
        const submitButton = document.getElementById('register-submit');
        let selectedRole = 'User';

        passwordToggle.addEventListener('click', () => togglePasswordVisibility('reg-password', passwordToggle));
        confirmPasswordToggle.addEventListener('click', () => togglePasswordVisibility('confirm-password', confirmPasswordToggle));
       
        // Role selection logic
        roleSelection.addEventListener('click', (e) => {
            const button = e.target.closest('.role-btn');
            if (!button) return;

            selectedRole = button.dataset.role;
            document.querySelectorAll('.role-btn').forEach(btn => {
                btn.classList.remove('role-btn-active');
                btn.classList.add('bg-gray-900/50', 'border-gray-700', 'text-slate-400');
            });
            button.classList.add('role-btn-active');
            button.classList.remove('bg-gray-900/50', 'border-gray-700', 'text-slate-400');
        });

        // Password strength logic
        passwordInput.addEventListener('input', () => {
            const pass = passwordInput.value;
            let score = 0;
            if (pass.length >= 8) score++;
            if (/[A-Z]/.test(pass)) score++;
            if (/[a-z]/.test(pass)) score++;
            if (/[0-9]/.test(pass)) score++;
            if (/[^A-Za-z0-9]/.test(pass)) score++;

            const strengthLabels = ["Very Weak", "Weak", "Fair", "Good", "Strong"];
            const strengthClasses = ["strength-very-weak", "strength-weak", "strength-fair", "strength-good", "strength-strong"];
           
            strengthBar.style.width = `${(score / 5) * 100}%`;
            strengthBar.className = `transition-all duration-300 h-full ${strengthClasses[score - 1] || ''}`;
            strengthText.textContent = pass.length > 0 ? strengthLabels[score - 1] || '' : '';
        });
       
        // Form validation and submission
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('reg-username').value;
            const email = document.getElementById('reg-email').value;
            const password = passwordInput.value;
            const confirmPassword = document.getElementById('confirm-password').value;

            if (validateRegisterForm(username, email, password, confirmPassword)) {
                showLoading(submitButton);

                setTimeout(() => {
                    const users = JSON.parse(localStorage.getItem('users')) || [];
                    if (users.find(user => user.username === username)) {
                        document.getElementById('username-error').textContent = "Username already exists.";
                        hideLoading(submitButton, 'Register');
                        return;
                    }

                    // Store pending user data in sessionStorage
                    sessionStorage.setItem('pendingUsername', username);
                    sessionStorage.setItem('pendingEmail', email);
                    sessionStorage.setItem('pendingPassword', password);
                    sessionStorage.setItem('pendingRole', selectedRole);

                    // Redirect to MFA page for OTP verification
                    window.location.href = 'mfa.html?type=register';
                }, 1500);
            }
        });

        function validateRegisterForm(username, email, password, confirmPassword) {
            let isValid = true;
           
            // Reset errors
            document.getElementById('username-error').textContent = '';
            document.getElementById('email-error').textContent = '';
            document.getElementById('password-error').textContent = '';
            document.getElementById('confirm-password-error').textContent = '';

            if (!username) {
                document.getElementById('username-error').textContent = "Username is required.";
                isValid = false;
            }
            if (!email) {
                document.getElementById('email-error').textContent = "Email is required.";
                isValid = false;
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                document.getElementById('email-error').textContent = "Invalid email format.";
                isValid = false;
            }
            if (password.length < 8) {
                document.getElementById('password-error').textContent = "Password must be at least 8 characters.";
                isValid = false;
            }
            if (password !== confirmPassword) {
                document.getElementById('confirm-password-error').textContent = "Passwords do not match.";
                isValid = false;
            }
            return isValid;
        }
    }
});
