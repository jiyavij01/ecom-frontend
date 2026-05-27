<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Orders Management | Inventory Manager</title>
<!-- Material Symbols -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Google Fonts: Inter & JetBrains Mono -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;family=JetBrains+Mono&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Tailwind CSS -->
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
        }
        body { font-family: 'Inter', sans-serif; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
        .glass-card { background: rgba(255, 255, 255, 0.8); backdrop-filter: blur(12px); }
        .custom-shadow { box-shadow: 0px 10px 15px -3px rgba(0, 0, 0, 0.05); }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background text-on-surface overflow-x-hidden">
<!-- TopAppBar -->
<header class="w-full top-0 sticky z-50 bg-surface-container-lowest dark:bg-surface-dim border-b border-outline-variant dark:border-outline">
<div class="flex justify-between items-center px-lg py-md w-full max-w-container-max mx-auto">
<div class="flex items-center gap-md">
<span class="material-symbols-outlined text-secondary dark:text-secondary-fixed-dim" data-icon="admin_panel_settings">admin_panel_settings</span>
<h1 class="font-headline-md text-headline-md font-bold text-primary dark:text-on-primary-fixed">Inventory Manager</h1>
</div>
<div class="flex items-center gap-lg">
<nav class="hidden md:flex gap-lg items-center">
<span class="text-on-surface-variant dark:text-on-tertiary-container font-label-md text-label-md cursor-pointer hover:bg-surface-container-low transition-colors px-sm py-xs">Dashboard</span>
<span class="text-on-surface-variant dark:text-on-tertiary-container font-label-md text-label-md cursor-pointer hover:bg-surface-container-low transition-colors px-sm py-xs">Products</span>
<span class="text-secondary font-bold border-b-2 border-secondary font-label-md text-label-md cursor-pointer px-sm py-xs">Orders</span>
</nav>
<span class="material-symbols-outlined text-secondary dark:text-secondary-fixed-dim cursor-pointer active:opacity-80 transition-opacity" data-icon="account_circle">account_circle</span>
</div>
</div>
</header>
<div class="flex">
<!-- NavigationDrawer -->
<aside class="fixed left-0 top-0 h-screen w-[280px] hidden lg:flex flex-col h-full py-xl bg-primary-container dark:bg-inverse-surface z-40">
<div class="px-xl mb-xl">
<div class="flex items-center gap-md mb-md">
<div class="w-12 h-12 rounded-full bg-secondary-fixed flex items-center justify-center overflow-hidden border-2 border-on-secondary-container">
<img alt="Admin User" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxhub06iZ7Q29ROTcqJ4FHH4QDq5eYhgJIVjdAOyZS9Pq-oNSg6VD2we_JWWTDLZXfDZasrQcNmZiARezl0NSMwr86VA1tUrVPSIqvoNfdSvA4QWfXTyPX526_brl5-k58FXSKeTUUIm_CxTdejqFl3-8ow3sVbcwYzB0dlnGyrXl_OeJOrLB1pvg-t8QMDZnIgAKl9Wh49XTBwxAj1kHMJXjYDbdkDods0nqlIuIGcjvzfKM2llRrGI-Vdbi0-6dYy92UusmMQLVY"/>
</div>
<div>
<p class="font-headline-sm text-headline-sm font-bold text-on-secondary-container">Operations Lead</p>
<p class="font-label-md text-label-md text-on-primary-container">Admin Console</p>
</div>
</div>
<p class="text-on-primary-container/60 font-code-sm text-code-sm">v2.4.0</p>
</div>
<nav class="flex flex-col gap-xs">
<a class="flex items-center gap-md text-on-primary-container hover:bg-on-primary-fixed-variant/10 rounded-full mx-sm px-md py-sm transition-all duration-200" href="#">
<span class="material-symbols-outlined" data-icon="dashboard">dashboard</span>
<span class="font-label-md text-label-md">Dashboard</span>
</a>
<a class="flex items-center gap-md text-on-primary-container hover:bg-on-primary-fixed-variant/10 rounded-full mx-sm px-md py-sm transition-all duration-200" href="#">
<span class="material-symbols-outlined" data-icon="inventory_2">inventory_2</span>
<span class="font-label-md text-label-md">Products</span>
</a>
<a class="flex items-center gap-md bg-secondary-container text-on-secondary-container rounded-full mx-sm px-md py-sm border-l-4 border-secondary transition-all duration-200" href="#">
<span class="material-symbols-outlined" data-icon="shopping_cart">shopping_cart</span>
<span class="font-label-md text-label-md">Orders</span>
</a>
<a class="flex items-center gap-md text-on-primary-container hover:bg-on-primary-fixed-variant/10 rounded-full mx-sm px-md py-sm transition-all duration-200" href="#">
<span class="material-symbols-outlined" data-icon="group">group</span>
<span class="font-label-md text-label-md">Users</span>
</a>
<a class="flex items-center gap-md text-on-primary-container hover:bg-on-primary-fixed-variant/10 rounded-full mx-sm px-md py-sm transition-all duration-200" href="#">
<span class="material-symbols-outlined" data-icon="settings">settings</span>
<span class="font-label-md text-label-md">Settings</span>
</a>
</nav>
</aside>
<!-- Main Content Area -->
<main class="lg:ml-[280px] flex-1 px-md lg:px-2xl py-xl max-w-container-max mx-auto">
<header class="mb-xl flex flex-col md:flex-row md:items-end justify-between gap-md">
<div>
<nav class="flex gap-xs text-on-surface-variant font-label-md text-label-md mb-xs">
<span>Console</span>
<span>/</span>
<span class="text-secondary font-bold">Orders</span>
</nav>
<h2 class="font-display-lg text-display-lg text-primary">Transaction Registry</h2>
</div>
<div class="bg-surface-container-high px-md py-sm rounded-lg flex items-center gap-sm" id="auth-status">
<span class="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
<span class="font-label-md text-label-md text-on-surface-variant uppercase">Secure Session Active</span>
</div>
</header>
<!-- Bento Grid Layout -->
<div class="grid grid-cols-12 gap-lg">
<!-- Quick Statistics -->
<div class="col-span-12 lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-lg">
<div class="bg-surface-container-lowest border border-outline-variant p-md rounded-lg custom-shadow">
<p class="font-label-md text-label-md text-on-tertiary-container uppercase mb-xs">Total Orders</p>
<h3 class="font-headline-md text-headline-md text-primary" id="stat-count">0</h3>
<div class="mt-md text-secondary font-label-md text-label-md flex items-center gap-xs">
<span class="material-symbols-outlined text-[16px]" data-icon="trending_up">trending_up</span>
<span>+12% vs last month</span>
</div>
</div>
<div class="bg-surface-container-lowest border border-outline-variant p-md rounded-lg custom-shadow">
<p class="font-label-md text-label-md text-on-tertiary-container uppercase mb-xs">Processing Volume</p>
<h3 class="font-headline-md text-headline-md text-primary" id="stat-volume">$0.00</h3>
<div class="mt-md text-on-surface-variant font-label-md text-label-md flex items-center gap-xs">
<span class="material-symbols-outlined text-[16px]" data-icon="verified">verified</span>
<span>Real-time tracking</span>
</div>
</div>
<div class="bg-surface-container-lowest border border-outline-variant p-md rounded-lg custom-shadow">
<p class="font-label-md text-label-md text-on-tertiary-container uppercase mb-xs">Avg. Order Value</p>
<h3 class="font-headline-md text-headline-md text-primary">$1,240</h3>
<div class="mt-md text-error font-label-md text-label-md flex items-center gap-xs">
<span class="material-symbols-outlined text-[16px]" data-icon="trending_down">trending_down</span>
<span>-2% volatility</span>
</div>
</div>
</div>
<!-- Form Section: Place New Order -->
<div class="col-span-12 lg:col-span-4 row-span-2">
<section class="bg-surface-container-lowest border border-outline-variant rounded-xl p-xl custom-shadow sticky top-24">
<div class="flex items-center gap-sm mb-lg">
<span class="material-symbols-outlined text-secondary" data-icon="add_circle">add_circle</span>
<h3 class="font-headline-sm text-headline-sm text-primary">Place New Order</h3>
</div>
<form class="space-y-lg" id="orderForm">
<div class="space-y-xs">
<label class="font-label-md text-label-md text-on-surface-variant" for="userId">Client Identification (User ID)</label>
<div class="relative">
<span class="material-symbols-outlined absolute left-md top-1/2 -translate-y-1/2 text-on-surface-variant/50" data-icon="badge">badge</span>
<input class="w-full pl-xl pr-md py-md bg-surface border border-outline-variant rounded focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none font-body-md text-body-md" id="userId" name="userId" placeholder="UID-8829-X" required="" type="text"/>
</div>
</div>
<div class="space-y-xs">
<label class="font-label-md text-label-md text-on-surface-variant" for="amount">Transaction Amount (USD)</label>
<div class="relative">
<span class="material-symbols-outlined absolute left-md top-1/2 -translate-y-1/2 text-on-surface-variant/50" data-icon="payments">payments</span>
<input class="w-full pl-xl pr-md py-md bg-surface border border-outline-variant rounded focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none font-body-md text-body-md" id="amount" name="amount" placeholder="0.00" required="" step="0.01" type="number"/>
</div>
</div>
<div class="pt-md">
<button class="w-full bg-secondary hover:bg-secondary/90 text-on-secondary font-label-md text-label-md py-md rounded-lg flex items-center justify-center gap-sm transition-all transform active:scale-95" id="submitBtn" type="submit">
<span class="material-symbols-outlined text-[20px]" data-icon="rocket_launch">rocket_launch</span>
<span>AUTHORIZE ORDER</span>
</button>
</div>
</form>
<div class="mt-md hidden p-md rounded font-label-md text-label-md" id="formMessage"></div>
</section>
</div>
<!-- Order List Section -->
<div class="col-span-12 lg:col-span-8">
<section class="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden custom-shadow">
<div class="px-xl py-lg bg-surface-container-low border-b border-outline-variant flex items-center justify-between">
<h3 class="font-headline-sm text-headline-sm text-primary">Order Ledger</h3>
<div class="flex items-center gap-md">
<div class="relative hidden sm:block">
<span class="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant/60 text-[18px]" data-icon="search">search</span>
<input class="pl-xl pr-md py-xs bg-surface-container-lowest border border-outline-variant rounded-full text-label-md font-label-md w-48 focus:w-64 transition-all outline-none" placeholder="Filter records..." type="text"/>
</div>
<button class="p-xs hover:bg-surface-container-high rounded transition-colors" onclick="fetchOrders()" title="Refresh">
<span class="material-symbols-outlined text-on-surface-variant" data-icon="refresh">refresh</span>
</button>
</div>
</div>
<div class="overflow-x-auto">
<table class="w-full text-left">
<thead class="bg-surface-container-low/50">
<tr>
<th class="px-xl py-md font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Order ID</th>
<th class="px-xl py-md font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Client UID</th>
<th class="px-xl py-md font-label-md text-label-md text-on-surface-variant uppercase tracking-wider text-right">Amount</th>
<th class="px-xl py-md font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Status</th>
<th class="px-xl py-md font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Timestamp</th>
</tr>
</thead>
<tbody class="divide-y divide-outline-variant" id="orderTableBody">
<!-- Dynamic rows will be injected here -->
<tr class="animate-pulse">
<td class="px-xl py-2xl text-center" colspan="5">
<div class="flex flex-col items-center gap-md">
<span class="material-symbols-outlined text-outline text-[40px] animate-spin" data-icon="sync">sync</span>
<p class="font-body-md text-body-md text-on-surface-variant">Syncing with secure ledger...</p>
</div>
</td>
</tr>
</tbody>
</table>
</div>
<div class="hidden flex flex-col items-center justify-center py-2xl text-on-surface-variant" id="noDataMessage">
<span class="material-symbols-outlined text-[64px] mb-md text-outline-variant" data-icon="inventory">inventory</span>
<p class="font-headline-sm text-headline-sm">No records found</p>
<p class="font-body-md text-body-md">The historical ledger is currently empty.</p>
</div>
</section>
</div>
</div>
</main>
</div>
<!-- Error Toast Notification -->
<div class="fixed bottom-xl right-xl z-[100] translate-y-full opacity-0 transition-all duration-300 pointer-events-none" id="errorToast">
<div class="bg-error text-on-error px-xl py-md rounded-lg custom-shadow flex items-center gap-md">
<span class="material-symbols-outlined" data-icon="error_outline">error_outline</span>
<div>
<p class="font-label-md text-label-md font-bold">System Error</p>
<p class="font-body-md text-body-md" id="errorMessageText">Authentication failed or server unreachable.</p>
</div>
</div>
</div>
<script>
        // Authentication Guard
        const token = localStorage.getItem('token');
        if (!token) {
            window.location.href = '/login'; 
        }

        // State Management
        let orders = [];

        async function fetchOrders() {
            try {
                const response = await fetch('http://localhost:9090/api/orders', {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });

                if (response.status === 401) {
                    localStorage.removeItem('token');
                    window.location.href = '/login';
                    return;
                }

                if (!response.ok) throw new Error('Ledger fetch failed');

                orders = await response.json();
                renderOrders();
                updateStats();
            } catch (err) {
                console.error(err);
                showToast(err.message || 'Error connecting to infrastructure.');
                // Fallback: Clear loading state if API is unreachable
                document.getElementById('orderTableBody').innerHTML = '';
                document.getElementById('noDataMessage').classList.remove('hidden');
            }
        }

        function renderOrders() {
            const tbody = document.getElementById('orderTableBody');
            const noData = document.getElementById('noDataMessage');
            
            if (!orders || orders.length === 0) {
                tbody.innerHTML = '';
                noData.classList.remove('hidden');
                return;
            }

            noData.classList.add('hidden');
            tbody.innerHTML = orders.map((order, index) => `
                <tr class="hover:bg-surface-container-low transition-colors group">
                    <td class="px-xl py-md">
                        <div class="flex items-center gap-sm">
                            <span class="font-code-sm text-code-sm text-secondary bg-secondary-fixed px-xs rounded">#${order.id || index + 100}</span>
                        </div>
                    </td>
                    <td class="px-xl py-md font-body-md text-body-md text-primary">${order.userId}</td>
                    <td class="px-xl py-md font-body-md text-body-md text-right font-bold">$${parseFloat(order.amount).toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                    <td class="px-xl py-md">
                        <span class="px-sm py-xs rounded-full font-label-md text-label-md bg-tertiary-fixed text-on-tertiary-fixed flex items-center w-fit gap-xs">
                            <span class="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                            COMPLETED
                        </span>
                    </td>
                    <td class="px-xl py-md font-label-md text-label-md text-on-surface-variant">
                        ${new Date().toLocaleDateString()}
                        <span class="block text-[10px] opacity-60">${new Date().toLocaleTimeString()}</span>
                    </td>
                </tr>
            `).join('');
        }

        function updateStats() {
            const totalCount = orders.length;
            const totalVolume = orders.reduce((acc, curr) => acc + parseFloat(curr.amount || 0), 0);
            
            document.getElementById('stat-count').innerText = totalCount;
            document.getElementById('stat-volume').innerText = `$${totalVolume.toLocaleString(undefined, {minimumFractionDigits: 2})}`;
        }

        // Form Handling
        document.getElementById('orderForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = document.getElementById('submitBtn');
            const originalBtnContent = submitBtn.innerHTML;
            
            // UI Feedback
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span class="material-symbols-outlined animate-spin text-[20px]" data-icon="sync">sync</span> <span>PROCESSING...</span>`;

            const formData = {
                userId: document.getElementById('userId').value,
                amount: parseFloat(document.getElementById('amount').value)
            };

            try {
                const response = await fetch('http://localhost:9090/api/orders', {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                if (!response.ok) throw new Error('Authorization failed');

                // Success logic
                document.getElementById('orderForm').reset();
                await fetchOrders(); // Refresh list
                
                const msg = document.getElementById('formMessage');
                msg.className = "mt-md p-md rounded font-label-md text-label-md bg-secondary-fixed text-on-secondary-fixed";
                msg.innerHTML = "Order successfully synchronized with vault.";
                msg.classList.remove('hidden');
                
                setTimeout(() => msg.classList.add('hidden'), 3000);

            } catch (err) {
                showToast(err.message || 'Failed to place order.');
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnContent;
            }
        });

        function showToast(message) {
            const toast = document.getElementById('errorToast');
            const text = document.getElementById('errorMessageText');
            text.innerText = message;
            toast.classList.remove('translate-y-full', 'opacity-0');
            toast.classList.add('translate-y-0', 'opacity-100');
            
            setTimeout(() => {
                toast.classList.add('translate-y-full', 'opacity-0');
                toast.classList.remove('translate-y-0', 'opacity-100');
            }, 5000);
        }

        // Init
        window.onload = fetchOrders;
    </script>
</body></html>