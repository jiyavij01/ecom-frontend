<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Users Dashboard | Inventory Manager</title>
<!-- Google Fonts & Material Symbols -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;family=JetBrains+Mono&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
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
                }
            }
        }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
            display: inline-block;
            vertical-align: middle;
        }
        body { font-family: 'Inter', sans-serif; }
        .sidebar-transition { transition: transform 0.3s ease; }
        .user-row:hover { background-color: #f1f5f9; }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background text-on-surface">
<!-- Auth Guard -->
<script>
        (function() {
            const token = localStorage.getItem('token');
            if (!token) {
                window.location.href = '/login';
            }
        })();
    </script>
<!-- App Layout Container -->
<div class="flex min-h-screen">
<!-- NavigationDrawer (Shared Component) -->
<aside class="fixed left-0 top-0 h-screen w-[280px] bg-primary-container dark:bg-inverse-surface hidden lg:flex flex-col h-full py-xl z-50">
<div class="px-lg mb-xl">
<div class="flex items-center gap-md">
<div class="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center">
<span class="material-symbols-outlined text-on-secondary-container">admin_panel_settings</span>
</div>
<div>
<h2 class="font-headline-sm text-headline-sm font-bold text-on-secondary-container">Operations Lead</h2>
<p class="font-label-md text-label-md text-on-primary-container opacity-80">Admin Console</p>
</div>
</div>
</div>
<nav class="flex-grow space-y-xs">
<a class="flex items-center gap-md text-on-primary-container hover:bg-on-primary-fixed-variant/10 rounded-full mx-sm px-md py-sm transition-all duration-200 ease-in-out" href="#">
<span class="material-symbols-outlined">dashboard</span>
<span class="font-label-md text-label-md">Dashboard</span>
</a>
<a class="flex items-center gap-md text-on-primary-container hover:bg-on-primary-fixed-variant/10 rounded-full mx-sm px-md py-sm transition-all duration-200 ease-in-out" href="#">
<span class="material-symbols-outlined">inventory_2</span>
<span class="font-label-md text-label-md">Products</span>
</a>
<a class="flex items-center gap-md text-on-primary-container hover:bg-on-primary-fixed-variant/10 rounded-full mx-sm px-md py-sm transition-all duration-200 ease-in-out" href="#">
<span class="material-symbols-outlined">shopping_cart</span>
<span class="font-label-md text-label-md">Orders</span>
</a>
<!-- Active Tab: Users -->
<a class="flex items-center gap-md bg-secondary-container text-on-secondary-container rounded-full mx-sm px-md py-sm border-l-4 border-secondary transition-all duration-200 ease-in-out" href="#">
<span class="material-symbols-outlined">group</span>
<span class="font-label-md text-label-md">Users</span>
</a>
<a class="flex items-center gap-md text-on-primary-container hover:bg-on-primary-fixed-variant/10 rounded-full mx-sm px-md py-sm transition-all duration-200 ease-in-out" href="#">
<span class="material-symbols-outlined">settings</span>
<span class="font-label-md text-label-md">Settings</span>
</a>
</nav>
<div class="px-lg mt-auto pt-md border-t border-on-primary-fixed-variant/20">
<p class="font-label-md text-label-md text-on-primary-container/50">v2.4.0</p>
</div>
</aside>
<!-- Main Content Area -->
<main class="flex-1 lg:ml-[280px] min-h-screen flex flex-col">
<!-- TopAppBar (Shared Component) -->
<header class="w-full top-0 sticky z-40 bg-surface-container-lowest dark:bg-surface-dim border-b border-outline-variant dark:border-outline">
<div class="flex justify-between items-center px-lg py-md w-full max-w-container-max mx-auto h-16">
<div class="flex items-center gap-md">
<span class="material-symbols-outlined text-secondary dark:text-secondary-fixed-dim cursor-pointer active:opacity-80 transition-opacity">admin_panel_settings</span>
<h1 class="font-headline-md text-headline-md font-bold text-primary dark:text-on-primary-fixed">Inventory Manager</h1>
</div>
<div class="flex items-center gap-lg">
<div class="hidden md:flex items-center gap-md">
<span class="font-label-md text-label-md text-on-surface-variant">Admin Console</span>
</div>
<span class="material-symbols-outlined text-secondary dark:text-secondary-fixed-dim cursor-pointer active:opacity-80 transition-opacity" style="font-variation-settings: 'FILL' 1;">account_circle</span>
</div>
</div>
</header>
<!-- Dashboard Content -->
<div class="p-lg lg:p-2xl flex-1 max-w-container-max mx-auto w-full">
<div class="mb-xl flex flex-col md:flex-row md:items-end justify-between gap-md">
<div>
<h2 class="font-display-lg text-display-lg text-primary mb-xs">User Directory</h2>
<p class="font-body-lg text-body-lg text-on-surface-variant">Manage organization access and system permissions.</p>
</div>
<div class="flex gap-sm">
<button class="flex items-center gap-xs px-md py-sm bg-secondary text-on-secondary rounded-lg font-label-md text-label-md hover:opacity-90 transition-opacity">
<span class="material-symbols-outlined text-[18px]">person_add</span>
                            ADD USER
                        </button>
</div>
</div>
<!-- Stats Overview (Asymmetric Layout) -->
<div class="grid grid-cols-1 md:grid-cols-12 gap-lg mb-xl">
<div class="md:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-xl p-lg flex items-center justify-between overflow-hidden relative group">
<div>
<p class="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Total Active Users</p>
<h3 class="font-display-lg text-display-lg text-primary" id="total-count">--</h3>
<p class="font-body-md text-body-md text-secondary mt-xs flex items-center gap-xs">
<span class="material-symbols-outlined text-[16px]">trending_up</span>
                                +12% from last month
                            </p>
</div>
<div class="absolute right-[-20px] bottom-[-20px] opacity-5 group-hover:scale-110 transition-transform duration-500">
<span class="material-symbols-outlined text-[180px]">groups</span>
</div>
</div>
<div class="md:col-span-4 bg-primary text-on-primary rounded-xl p-lg flex flex-col justify-between">
<span class="material-symbols-outlined text-on-secondary-container mb-md">verified_user</span>
<div>
<p class="font-label-md text-label-md text-on-primary-container opacity-70">Security Protocol</p>
<h3 class="font-headline-sm text-headline-sm">JWT Authentication</h3>
<p class="font-body-md text-body-md opacity-60 mt-xs">Strict access control active.</p>
</div>
</div>
</div>
<!-- Main Data Table Container -->
<div class="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
<div class="px-lg py-md border-b border-outline-variant flex justify-between items-center bg-surface-container-low">
<h3 class="font-headline-sm text-headline-sm">All System Users</h3>
<div class="relative w-64">
<span class="material-symbols-outlined absolute left-md top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
<input class="w-full pl-xl pr-md py-xs bg-surface border border-outline-variant rounded-full text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all" placeholder="Search users..." type="text"/>
</div>
</div>
<div class="overflow-x-auto">
<table class="w-full border-collapse">
<thead>
<tr class="bg-surface-container-low/50">
<th class="text-left px-lg py-md font-label-md text-label-md text-on-surface-variant uppercase">User</th>
<th class="text-left px-lg py-md font-label-md text-label-md text-on-surface-variant uppercase">Role</th>
<th class="text-left px-lg py-md font-label-md text-label-md text-on-surface-variant uppercase">Status</th>
<th class="text-left px-lg py-md font-label-md text-label-md text-on-surface-variant uppercase">Actions</th>
</tr>
</thead>
<tbody class="divide-y divide-outline-variant" id="user-table-body">
<!-- Loading State -->
<tr id="loading-row">
<td class="px-lg py-xl text-center" colspan="4">
<div class="flex flex-col items-center gap-md opacity-50">
<div class="w-8 h-8 border-4 border-secondary border-t-transparent rounded-full animate-spin"></div>
<p class="font-body-md text-body-md">Fetching user data...</p>
</div>
</td>
</tr>
</tbody>
</table>
</div>
<div class="px-lg py-md border-t border-outline-variant flex items-center justify-between bg-surface-container-low/30">
<p class="font-label-md text-label-md text-on-surface-variant">Showing 1 to <span id="current-count">0</span> of <span id="total-ref">0</span> users</p>
<div class="flex gap-xs">
<button class="p-xs hover:bg-surface-container rounded transition-colors disabled:opacity-30"><span class="material-symbols-outlined">chevron_left</span></button>
<button class="p-xs hover:bg-surface-container rounded transition-colors disabled:opacity-30"><span class="material-symbols-outlined">chevron_right</span></button>
</div>
</div>
</div>
</div>
</main>
</div>
<!-- Error Toast -->
<div class="fixed bottom-lg right-lg translate-y-20 opacity-0 bg-error text-on-error px-lg py-md rounded-lg shadow-xl transition-all duration-300 z-[100] flex items-center gap-md" id="toast">
<span class="material-symbols-outlined">report_problem</span>
<span class="font-body-md text-body-md" id="toast-message">An error occurred.</span>
</div>
<script>
        const API_BASE = 'http://localhost:9090/api/data/userjwt';
        const userTableBody = document.getElementById('user-table-body');
        const loadingRow = document.getElementById('loading-row');
        const totalCountDisplay = document.getElementById('total-count');
        const currentCountDisplay = document.getElementById('current-count');
        const totalRefDisplay = document.getElementById('total-ref');

        async function fetchUsers() {
            const token = localStorage.getItem('token');
            if (!token) {
                window.location.href = '/login';
                return;
            }

            try {
                const response = await fetch(`${API_BASE}/getallusers`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });

                if (!response.ok) {
                    if (response.status === 401) window.location.href = '/login';
                    throw new Error('Failed to fetch users');
                }

                const users = await response.json();
                renderUsers(users);
            } catch (error) {
                showToast(error.message);
                userTableBody.innerHTML = `<tr><td colspan="4" class="px-lg py-xl text-center text-error font-body-md">Error loading users. Please try again.</td></tr>`;
            }
        }

        function renderUsers(users) {
            loadingRow.style.display = 'none';
            userTableBody.innerHTML = '';
            
            totalCountDisplay.textContent = users.length;
            currentCountDisplay.textContent = users.length;
            totalRefDisplay.textContent = users.length;

            if (users.length === 0) {
                userTableBody.innerHTML = `<tr><td colspan="4" class="px-lg py-xl text-center text-on-surface-variant font-body-md">No users found.</td></tr>`;
                return;
            }

            users.forEach(user => {
                const row = document.createElement('tr');
                row.className = 'user-row transition-colors';
                row.innerHTML = `
                    <td class="px-lg py-md">
                        <div class="flex items-center gap-md">
                            <div class="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center font-bold text-secondary">
                                ${user.username ? user.username.charAt(0).toUpperCase() : 'U'}
                            </div>
                            <div>
                                <p class="font-body-md text-body-md font-semibold text-primary">${user.username || 'Anonymous'}</p>
                                <p class="font-label-md text-label-md text-on-surface-variant">${user.email || 'no-email@system.com'}</p>
                            </div>
                        </div>
                    </td>
                    <td class="px-lg py-md">
                        <span class="font-body-md text-body-md text-on-surface-variant">${user.role || 'Member'}</span>
                    </td>
                    <td class="px-lg py-md">
                        <span class="px-sm py-xs bg-green-100 text-green-800 text-[10px] font-bold uppercase rounded-full tracking-wider">Active</span>
                    </td>
                    <td class="px-lg py-md">
                        <div class="flex items-center gap-sm">
                            <button class="p-xs text-on-surface-variant hover:text-secondary transition-colors" title="Edit">
                                <span class="material-symbols-outlined text-[20px]">edit</span>
                            </button>
                            <button onclick="deleteUser('${user.id}')" class="p-xs text-on-surface-variant hover:text-error transition-colors" title="Delete">
                                <span class="material-symbols-outlined text-[20px]">delete</span>
                            </button>
                        </div>
                    </td>
                `;
                userTableBody.appendChild(row);
            });
        }

        async function deleteUser(id) {
            if (!confirm('Are you sure you want to delete this user? This action cannot be undone.')) return;

            const token = localStorage.getItem('token');
            try {
                const response = await fetch(`${API_BASE}/delete/${id}`, {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });

                if (response.ok) {
                    showToast('User deleted successfully', false);
                    fetchUsers(); // Refresh list
                } else {
                    const data = await response.json();
                    throw new Error(data.message || 'Failed to delete user');
                }
            } catch (error) {
                showToast(error.message);
            }
        }

        function showToast(message, isError = true) {
            const toast = document.getElementById('toast');
            const toastMessage = document.getElementById('toast-message');
            
            toast.className = `fixed bottom-lg right-lg p-lg rounded-lg shadow-2xl transition-all duration-300 z-[100] flex items-center gap-md ${isError ? 'bg-error text-on-error' : 'bg-secondary text-on-secondary'}`;
            toastMessage.textContent = message;
            
            toast.classList.remove('translate-y-20', 'opacity-0');
            
            setTimeout(() => {
                toast.classList.add('translate-y-20', 'opacity-0');
            }, 3000);
        }

        // Initialize
        document.addEventListener('DOMContentLoaded', fetchUsers);
    </script>
</body></html>