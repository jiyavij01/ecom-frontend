<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Create Account | Inventory Manager</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;family=JetBrains+Mono&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        [data-weight="fill"] {
            font-variation-settings: 'FILL' 1;
        }
        body {
            font-family: 'Inter', sans-serif;
        }
    </style>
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
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background min-h-screen flex items-center justify-center p-md">
<!-- Auth Container -->
<main class="w-full max-w-[1100px] grid grid-cols-1 md:grid-cols-2 bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant shadow-sm min-h-[640px]">
<!-- Left Side: Visual/Branding Section -->
<section class="relative hidden md:flex flex-col justify-between p-2xl bg-primary-container text-on-secondary-container">
<div class="relative z-10">
<div class="flex items-center gap-sm mb-xl">
<span class="material-symbols-outlined text-secondary text-[32px]">admin_panel_settings</span>
<h1 class="font-headline-md text-headline-md font-bold tracking-tight">Inventory Manager</h1>
</div>
<div class="space-y-md">
<h2 class="font-display-lg text-display-lg leading-tight">Scale your eCommerce operations with precision.</h2>
<p class="font-body-lg text-body-lg text-on-primary-container max-w-[340px]">Access advanced tracking, real-time analytics, and seamless order management in one secure environment.</p>
</div>
</div>
<div class="relative z-10 flex gap-md items-center">
<div class="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center">
<span class="material-symbols-outlined text-on-secondary-container" data-weight="fill">security</span>
</div>
<p class="font-label-md text-label-md uppercase tracking-widest opacity-80">Enterprise Grade Security</p>
</div>
<!-- Background Decorative Element -->
<div class="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
<div class="absolute -right-20 -top-20 w-80 h-80 bg-secondary rounded-full blur-[100px]"></div>
<div class="absolute -left-20 -bottom-20 w-80 h-80 bg-primary-fixed-dim rounded-full blur-[100px]"></div>
</div>
</section>
<!-- Right Side: Registration Form Section -->
<section class="flex flex-col p-xl lg:p-2xl justify-center">
<div class="max-w-[400px] mx-auto w-full">
<header class="mb-xl">
<h3 class="font-headline-md text-headline-md text-primary mb-xs">Create Account</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Enter your details to register as an administrator.</p>
</header>
<form class="space-y-md" id="registerForm">
<!-- Full Name -->
<div class="space-y-xs">
<label class="font-label-md text-label-md text-on-surface-variant" for="fullName">FULL NAME</label>
<div class="relative group">
<span class="material-symbols-outlined absolute left-md top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-secondary transition-colors">person</span>
<input class="w-full pl-[44px] pr-md py-sm bg-surface border border-outline-variant rounded-lg font-body-md text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all placeholder:text-outline/50" id="fullName" name="fullName" placeholder="John Doe" required="" type="text"/>
</div>
</div>
<!-- Email -->
<div class="space-y-xs">
<label class="font-label-md text-label-md text-on-surface-variant" for="email">EMAIL ADDRESS</label>
<div class="relative group">
<span class="material-symbols-outlined absolute left-md top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-secondary transition-colors">mail</span>
<input class="w-full pl-[44px] pr-md py-sm bg-surface border border-outline-variant rounded-lg font-body-md text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all placeholder:text-outline/50" id="email" name="email" placeholder="john@company.com" required="" type="email"/>
</div>
</div>
<!-- Contact Number -->
<div class="space-y-xs">
<label class="font-label-md text-label-md text-on-surface-variant" for="contactNumber">CONTACT NUMBER</label>
<div class="relative group">
<span class="material-symbols-outlined absolute left-md top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-secondary transition-colors">phone_iphone</span>
<input class="w-full pl-[44px] pr-md py-sm bg-surface border border-outline-variant rounded-lg font-body-md text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all placeholder:text-outline/50" id="contactNumber" name="contactNumber" placeholder="+1 (555) 000-0000" required="" type="tel"/>
</div>
</div>
<!-- Password -->
<div class="space-y-xs">
<label class="font-label-md text-label-md text-on-surface-variant" for="password">PASSWORD</label>
<div class="relative group">
<span class="material-symbols-outlined absolute left-md top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-secondary transition-colors">lock</span>
<input class="w-full pl-[44px] pr-md py-sm bg-surface border border-outline-variant rounded-lg font-body-md text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all placeholder:text-outline/50" id="password" name="password" placeholder="••••••••" required="" type="password"/>
</div>
</div>
<div class="pt-sm">
<button class="w-full bg-secondary text-on-secondary font-headline-sm text-headline-sm py-sm rounded-full hover:bg-secondary-fixed-dim hover:text-on-secondary-fixed transition-colors shadow-sm active:scale-[0.98] flex items-center justify-center gap-sm" id="submitBtn" type="submit">
                            Register Account
                            <span class="material-symbols-outlined" id="loader" style="display:none">autorenew</span>
</button>
</div>
</form>
<div class="mt-md p-sm rounded-lg font-body-md text-body-md text-center hidden" id="messageBox"></div>
<footer class="mt-xl text-center">
<p class="font-body-md text-body-md text-on-surface-variant">
                        Already have an account? 
                        <a class="text-secondary font-semibold hover:underline" href="/login">Log In</a>
</p>
</footer>
</div>
</section>
</main>
<script>
        const registerForm = document.getElementById('registerForm');
        const submitBtn = document.getElementById('submitBtn');
        const loader = document.getElementById('loader');
        const messageBox = document.getElementById('messageBox');

        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // UI State: Loading
            submitBtn.disabled = true;
            loader.style.display = 'inline-block';
            loader.classList.add('animate-spin');
            messageBox.classList.add('hidden');
            
            const formData = new FormData(registerForm);
            const payload = Object.fromEntries(formData.entries());

            try {
                const response = await fetch('http://localhost:9090/api/auth/register', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(payload),
                });

                if (response.ok) {
                    // Success Logic
                    messageBox.innerText = 'Registration successful! Redirecting to login...';
                    messageBox.className = 'mt-md p-sm rounded-lg font-body-md text-body-md text-center bg-secondary/10 text-secondary border border-secondary/20';
                    messageBox.classList.remove('hidden');
                    
                    // Delay for user feedback before redirect
                    setTimeout(() => {
                        window.location.href = '/login';
                    }, 2000);
                } else {
                    // Error Handling
                    const data = await response.json();
                    throw new Error(data.message || 'Registration failed. Please check your details.');
                }
            } catch (error) {
                // UI State: Error
                messageBox.innerText = error.message;
                messageBox.className = 'mt-md p-sm rounded-lg font-body-md text-body-md text-center bg-error/10 text-error border border-error/20';
                messageBox.classList.remove('hidden');
                
                submitBtn.disabled = false;
                loader.style.display = 'none';
                loader.classList.remove('animate-spin');
            }
        });

        // Simple animation for the "Inventory Manager" logo on hover
        const logo = document.querySelector('h1');
        logo.parentElement.addEventListener('mouseenter', () => {
            logo.classList.add('translate-x-1');
            logo.style.transition = 'transform 0.3s ease';
        });
        logo.parentElement.addEventListener('mouseleave', () => {
            logo.classList.remove('translate-x-1');
        });
    </script>
</body></html>