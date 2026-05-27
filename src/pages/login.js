<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Inventory Manager | Secure Login</title>
<!-- Google Fonts & Material Symbols -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;family=JetBrains+Mono&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            "colors": {
                    "on-surface-variant": "#45464d",
                    "on-secondary": "#ffffff",
                    "on-tertiary-container": "#75859d",
                    "outline": "#76777d",
                    "on-primary-fixed": "#131b2e",
                    "on-tertiary": "#ffffff",
                    "surface-tint": "#565e74",
                    "primary-container": "#131b2e",
                    "on-surface": "#191c1e",
                    "inverse-surface": "#2d3133",
                    "inverse-primary": "#bec6e0",
                    "on-tertiary-fixed-variant": "#38485d",
                    "primary-fixed": "#dae2fd",
                    "tertiary-fixed-dim": "#b7c8e1",
                    "outline-variant": "#c6c6cd",
                    "secondary-container": "#2170e4",
                    "on-primary-fixed-variant": "#3f465c",
                    "surface": "#f7f9fb",
                    "on-tertiary-fixed": "#0b1c30",
                    "secondary-fixed": "#d8e2ff",
                    "surface-bright": "#f7f9fb",
                    "primary-fixed-dim": "#bec6e0",
                    "on-error": "#ffffff",
                    "surface-variant": "#e0e3e5",
                    "on-primary-container": "#7c839b",
                    "secondary": "#0058be",
                    "error": "#ba1a1a",
                    "background": "#f7f9fb",
                    "surface-container-low": "#f2f4f6",
                    "on-background": "#191c1e",
                    "on-secondary-container": "#fefcff",
                    "surface-container-lowest": "#ffffff",
                    "primary": "#000000",
                    "surface-container": "#eceef0",
                    "secondary-fixed-dim": "#adc6ff",
                    "on-secondary-fixed": "#001a42",
                    "inverse-on-surface": "#eff1f3",
                    "tertiary": "#000000",
                    "surface-dim": "#d8dadc",
                    "tertiary-container": "#0b1c30",
                    "tertiary-fixed": "#d3e4fe",
                    "on-secondary-fixed-variant": "#004395",
                    "on-primary": "#ffffff",
                    "surface-container-highest": "#e0e3e5",
                    "on-error-container": "#93000a",
                    "surface-container-high": "#e6e8ea",
                    "error-container": "#ffdad6"
            },
            "borderRadius": {
                    "DEFAULT": "0.125rem",
                    "lg": "0.25rem",
                    "xl": "0.5rem",
                    "full": "0.75rem"
            },
            "spacing": {
                    "gutter": "1.5rem",
                    "base": "4px",
                    "lg": "1.5rem",
                    "xs": "0.25rem",
                    "xl": "2rem",
                    "container-max": "1440px",
                    "2xl": "3rem",
                    "sm": "0.5rem",
                    "md": "1rem"
            },
            "fontFamily": {
                    "label-md": ["Inter"],
                    "body-md": ["Inter"],
                    "headline-md": ["Inter"],
                    "body-lg": ["Inter"],
                    "display-lg": ["Inter"],
                    "headline-sm": ["Inter"],
                    "code-sm": ["JetBrains Mono"]
            },
            "fontSize": {
                    "label-md": ["12px", {"lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "500"}],
                    "body-md": ["14px", {"lineHeight": "20px", "fontWeight": "400"}],
                    "headline-md": ["24px", {"lineHeight": "32px", "letterSpacing": "-0.01em", "fontWeight": "600"}],
                    "body-lg": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
                    "display-lg": ["36px", {"lineHeight": "44px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                    "headline-sm": ["18px", {"lineHeight": "28px", "fontWeight": "600"}],
                    "code-sm": ["13px", {"lineHeight": "18px", "fontWeight": "400"}]
            }
          },
        },
      }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
            display: inline-block;
            line-height: 1;
            text-transform: none;
            letter-spacing: normal;
            word-wrap: normal;
            white-space: nowrap;
            direction: ltr;
        }
        body {
            background-color: #f7f9fb;
            font-family: 'Inter', sans-serif;
        }
        .glass-effect {
            background: rgba(255, 255, 255, 0.8);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="min-h-screen flex flex-col items-center justify-center p-md lg:p-xl">
<!-- Hero Background Element (Visual Interest) -->
<div class="fixed inset-0 -z-10 overflow-hidden">
<div class="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] rounded-full bg-secondary/5 blur-[120px]"></div>
<div class="absolute bottom-[-10%] left-[-5%] w-[30%] h-[30%] rounded-full bg-primary-container/5 blur-[100px]"></div>
</div>
<!-- Main Container: Bento-style split layout -->
<main class="w-full max-w-[1000px] grid grid-cols-1 lg:grid-cols-12 gap-gutter bg-surface-container-lowest border border-outline-variant shadow-sm overflow-hidden rounded-xl">
<!-- Left Side: Visual/Branding (Asymmetric Branding Section) -->
<section class="hidden lg:flex lg:col-span-5 bg-primary-container p-2xl flex-col justify-between relative overflow-hidden">
<div class="z-10">
<div class="flex items-center gap-sm mb-xl">
<span class="material-symbols-outlined text-secondary-fixed text-[32px]" data-icon="admin_panel_settings">admin_panel_settings</span>
<h1 class="font-headline-md text-headline-md font-bold text-on-secondary-container">Inventory Manager</h1>
</div>
<h2 class="font-display-lg text-display-lg text-white mb-md leading-tight">Precision in every transaction.</h2>
<p class="font-body-lg text-body-lg text-on-primary-container opacity-80">Access the administrative core to manage products, monitor global orders, and scale your ecommerce ecosystem.</p>
</div>
<!-- Abstract Decorative Element -->
<div class="absolute bottom-0 right-0 w-full h-1/2 opacity-20 pointer-events-none">
<img class="w-full h-full object-cover mix-blend-overlay" data-alt="A sophisticated data visualization dashboard showing interconnected nodes and sleek upward-trending graphs. The scene is rendered in deep blues and obsidian blacks with glowing electric blue accents, reflecting a high-tech corporate security environment. The lighting is low-key and professional, emphasizing a sense of power and control in a modern digital management interface." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRhBHLMn9crFpJem0Zfij_KefShJmOcLHMRXleOIELdCReavX69DdM6AGsK6CncDGQoKG2TWwlcQf3khyhIgr00uhgR3IeP9XqvtRW_TcLnHKRKQyiKcoEnBlNtg0yRDFluY3hFNwM_hiz9tcr8Pq74btSE2GXBXz6203RhNZ05TBQVbtP151lKi3njagWY8k_aZI_vV3gZxc1yLXAozB2Y_no71pk1dfOyrLFC9V3lWhBrSO5WYiQx5EKX8pAHCbKwU4xmsdGOYww"/>
</div>
<div class="z-10 flex items-center gap-xs">
<div class="w-2 h-2 rounded-full bg-secondary"></div>
<span class="font-label-md text-label-md text-on-primary-container uppercase tracking-widest">Enterprise Console v2.4.0</span>
</div>
</section>
<!-- Right Side: Login Form -->
<section class="col-span-1 lg:col-span-7 p-xl lg:p-2xl flex flex-col justify-center">
<div class="max-w-[400px] mx-auto w-full">
<header class="mb-xl">
<div class="lg:hidden flex items-center gap-sm mb-md">
<span class="material-symbols-outlined text-secondary" data-icon="admin_panel_settings">admin_panel_settings</span>
<span class="font-headline-sm text-headline-sm font-bold text-primary">Inventory Manager</span>
</div>
<h3 class="font-headline-md text-headline-md text-on-surface mb-xs">Welcome back</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Please enter your administrative credentials.</p>
</header>
<!-- Error Alert Box -->
<div class="hidden mb-md p-md bg-error-container text-on-error-container border border-error/20 rounded-lg flex items-start gap-sm animate-in fade-in slide-in-from-top-2 duration-300" id="errorMessage">
<span class="material-symbols-outlined text-[20px]" data-icon="error">error</span>
<span class="font-body-md text-body-md" id="errorText">Invalid email or password. Please try again.</span>
</div>
<form class="space-y-lg" id="loginForm">
<!-- Email Field -->
<div class="space-y-xs">
<label class="font-label-md text-label-md text-on-surface-variant block" for="email">EMAIL ADDRESS</label>
<div class="relative group">
<span class="absolute left-md top-1/2 -translate-y-1/2 material-symbols-outlined text-outline group-focus-within:text-secondary transition-colors" data-icon="mail">mail</span>
<input class="w-full pl-[44px] pr-md py-md bg-surface-container-low border border-outline-variant rounded-lg font-body-md text-body-md focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/10 transition-all placeholder:text-outline/50" id="email" name="email" placeholder="admin@ecommerce.com" required="" type="email"/>
</div>
</div>
<!-- Password Field -->
<div class="space-y-xs">
<div class="flex justify-between items-center">
<label class="font-label-md text-label-md text-on-surface-variant block" for="password">PASSWORD</label>
<a class="font-label-md text-label-md text-secondary hover:underline transition-all" href="#">Forgot?</a>
</div>
<div class="relative group">
<span class="absolute left-md top-1/2 -translate-y-1/2 material-symbols-outlined text-outline group-focus-within:text-secondary transition-colors" data-icon="lock">lock</span>
<input class="w-full pl-[44px] pr-[44px] py-md bg-surface-container-low border border-outline-variant rounded-lg font-body-md text-body-md focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/10 transition-all placeholder:text-outline/50" id="password" name="password" placeholder="••••••••" required="" type="password"/>
<button class="absolute right-md top-1/2 -translate-y-1/2 material-symbols-outlined text-outline hover:text-on-surface transition-colors" id="togglePassword" type="button">
<span class="material-symbols-outlined" data-icon="visibility">visibility</span>
</button>
</div>
</div>
<!-- Options -->
<div class="flex items-center gap-sm">
<input class="w-4 h-4 rounded border-outline-variant text-secondary focus:ring-secondary" id="remember" type="checkbox"/>
<label class="font-body-md text-body-md text-on-surface-variant cursor-pointer" for="remember">Stay signed in for 30 days</label>
</div>
<!-- Submit Button -->
<button class="w-full py-md bg-secondary text-on-secondary rounded-lg font-headline-sm text-headline-sm flex items-center justify-center gap-md hover:bg-secondary-fixed-dim hover:text-on-secondary-fixed transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed" id="submitBtn" type="submit">
<span>Sign In</span>
<span class="material-symbols-outlined" data-icon="arrow_forward">arrow_forward</span>
</button>
</form>
<footer class="mt-2xl pt-xl border-t border-outline-variant/30 text-center">
<p class="font-body-md text-body-md text-on-surface-variant">
                        Trouble accessing your account? <br class="md:hidden"/>
<a class="text-secondary font-bold hover:underline" href="#">Contact System Admin</a>
</p>
</footer>
</div>
</section>
</main>
<!-- Interactive Logic -->
<script>
        const loginForm = document.getElementById('loginForm');
        const submitBtn = document.getElementById('submitBtn');
        const errorMessage = document.getElementById('errorMessage');
        const errorText = document.getElementById('errorText');
        const togglePassword = document.getElementById('togglePassword');
        const passwordInput = document.getElementById('password');

        // Toggle Password Visibility
        togglePassword.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            const icon = type === 'password' ? 'visibility' : 'visibility_off';
            togglePassword.querySelector('.material-symbols-outlined').textContent = icon;
        });

        // API Logic
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // UI State: Loading
            submitBtn.disabled = true;
            submitBtn.innerHTML = `
                <span class="animate-spin material-symbols-outlined">progress_activity</span>
                <span>Authenticating...</span>
            `;
            errorMessage.classList.add('hidden');

            const email = document.getElementById('email').value;
            const password = passwordInput.value;

            try {
                const response = await fetch('http://localhost:9090/api/auth/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ email, password })
                });

                const data = await response.json();

                if (response.ok) {
                    // Success Path
                    if (data.token) {
                        localStorage.setItem('jwt_token', data.token);
                        // Mimic a redirect delay for better UX feel
                        setTimeout(() => {
                            window.location.href = '/dashboard/users'; // Assuming internal route
                        }, 800);
                    } else {
                        throw new Error('Token not received from server.');
                    }
                } else {
                    // Error Path (Status codes like 401, 403, 400)
                    showError(data.message || 'Invalid credentials. Please verify your email and password.');
                }
            } catch (err) {
                // Network or Unexpected Error
                console.error('Login Error:', err);
                showError('Server connection failed. Please ensure the authentication service is running.');
            } finally {
                // Reset UI State if redirect didn't happen
                submitBtn.disabled = false;
                submitBtn.innerHTML = `
                    <span>Sign In</span>
                    <span class="material-symbols-outlined">arrow_forward</span>
                `;
            }
        });

        function showError(message) {
            errorText.textContent = message;
            errorMessage.classList.remove('hidden');
            // Shake effect for focus
            errorMessage.classList.add('animate-bounce');
            setTimeout(() => errorMessage.classList.remove('animate-bounce'), 1000);
        }

        // Lightweight background effect (Micro-interaction)
        document.addEventListener('mousemove', (e) => {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            
            const heroImage = document.querySelector('section img');
            if(heroImage) {
                heroImage.style.transform = `translate(${x * 10}px, ${y * 10}px) scale(1.05)`;
            }
        });
    </script>
</body></html>