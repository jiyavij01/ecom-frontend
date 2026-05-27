<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Products | Inventory Manager</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;family=JetBrains+Mono&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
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
        }
        body { font-family: 'Inter', sans-serif; }
        .glass-card {
            background: rgba(255, 255, 255, 0.8);
            backdrop-filter: blur(8px);
            border: 1px solid rgba(226, 232, 240, 1);
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-surface text-on-surface min-h-screen">
<aside class="fixed left-0 top-0 h-screen w-[280px] bg-primary-container dark:bg-inverse-surface hidden lg:flex flex-col h-full py-xl z-50" id="nav-drawer">
<div class="px-lg mb-xl">
<h1 class="font-headline-sm text-headline-sm font-bold text-on-secondary-container">Inventory Manager</h1>
</div>
<div class="flex-grow space-y-xs overflow-y-auto">
<a class="flex items-center gap-md text-on-primary-container hover:bg-on-primary-fixed-variant/10 rounded-full mx-sm px-md py-sm transition-all duration-200" href="#">
<span class="material-symbols-outlined">dashboard</span>
<span class="font-label-md text-label-md">Dashboard</span>
</a>
<a class="flex items-center gap-md bg-secondary-container text-on-secondary-container rounded-full mx-sm px-md py-sm border-l-4 border-secondary transition-all duration-200" href="#">
<span class="material-symbols-outlined">inventory_2</span>
<span class="font-label-md text-label-md">Products</span>
</a>
<a class="flex items-center gap-md text-on-primary-container hover:bg-on-primary-fixed-variant/10 rounded-full mx-sm px-md py-sm transition-all duration-200" href="#">
<span class="material-symbols-outlined">shopping_cart</span>
<span class="font-label-md text-label-md">Orders</span>
</a>
<a class="flex items-center gap-md text-on-primary-container hover:bg-on-primary-fixed-variant/10 rounded-full mx-sm px-md py-sm transition-all duration-200" href="#">
<span class="material-symbols-outlined">group</span>
<span class="font-label-md text-label-md">Users</span>
</a>
<a class="flex items-center gap-md text-on-primary-container hover:bg-on-primary-fixed-variant/10 rounded-full mx-sm px-md py-sm transition-all duration-200" href="#">
<span class="material-symbols-outlined">settings</span>
<span class="font-label-md text-label-md">Settings</span>
</a>
</div>
<div class="mt-auto px-md pt-lg border-t border-on-primary-container/10">
<div class="flex items-center gap-md p-sm">
<div class="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
<span class="material-symbols-outlined">person</span>
</div>
<div>
<p class="font-label-md text-label-md text-on-secondary-container">Operations Lead</p>
<p class="text-[10px] opacity-60 text-on-secondary-container">v2.4.0</p>
</div>
</div>
</div>
</aside>
<div class="lg:ml-[280px] flex flex-col min-h-screen">
<header class="w-full top-0 sticky bg-surface-container-lowest dark:bg-surface-dim z-40 border-b border-outline-variant dark:border-outline">
<div class="flex justify-between items-center px-lg py-md w-full max-w-container-max mx-auto">
<div class="flex items-center gap-md">
<span class="material-symbols-outlined text-secondary dark:text-secondary-fixed-dim">admin_panel_settings</span>
<span class="font-headline-md text-headline-md font-bold text-primary dark:text-on-primary-fixed">Products</span>
</div>
<div class="flex items-center gap-md">
<div class="relative hidden md:block">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
<input class="pl-10 pr-4 py-2 bg-surface-container-low border-none rounded-full text-body-md focus:ring-2 focus:ring-secondary/20 w-64" placeholder="Search inventory..." type="text"/>
</div>
<span class="material-symbols-outlined text-secondary dark:text-secondary-fixed-dim cursor-pointer active:opacity-80 transition-opacity">account_circle</span>
</div>
</div>
</header>
<main class="flex-grow p-lg md:p-xl space-y-xl max-w-container-max w-full mx-auto">
<section class="grid grid-cols-1 lg:grid-cols-12 gap-lg">
<div class="lg:col-span-4 space-y-lg">
<div class="glass-card p-xl rounded-xl">
<div class="flex items-center gap-sm mb-xl">
<span class="material-symbols-outlined text-secondary">add_box</span>
<h2 class="font-headline-sm text-headline-sm">Add New Product</h2>
</div>
<form class="space-y-md" id="productForm">
<div>
<label class="block font-label-md text-label-md mb-xs text-on-surface-variant">Product Name</label>
<input class="w-full px-md py-sm rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/10 transition-all outline-none text-body-md" id="prodName" placeholder="e.g. Enterprise Server" required="" type="text"/>
</div>
<div class="grid grid-cols-2 gap-md">
<div>
<label class="block font-label-md text-label-md mb-xs text-on-surface-variant">Price ($)</label>
<input class="w-full px-md py-sm rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/10 transition-all outline-none text-body-md" id="prodPrice" placeholder="0.00" required="" type="number"/>
</div>
<div>
<label class="block font-label-md text-label-md mb-xs text-on-surface-variant">Stock</label>
<input class="w-full px-md py-sm rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/10 transition-all outline-none text-body-md" id="prodStock" placeholder="100" required="" type="number"/>
</div>
</div>
<div>
<label class="block font-label-md text-label-md mb-xs text-on-surface-variant">Category</label>
<select class="w-full px-md py-sm rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/10 transition-all outline-none text-body-md bg-white" id="prodCategory">
<option>Hardware</option>
<option>Software</option>
<option>Services</option>
<option>Networking</option>
</select>
</div>
<button class="w-full mt-xl bg-secondary text-on-secondary font-label-md text-label-md py-md rounded-lg hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-sm" type="submit">
<span class="material-symbols-outlined">check_circle</span>
                                Save Product
                            </button>
</form>
</div>
<div class="bg-primary-container p-xl rounded-xl text-white overflow-hidden relative group">
<div class="relative z-10">
<h3 class="font-headline-sm text-headline-sm mb-sm">Inventory Insights</h3>
<p class="font-body-md text-body-md opacity-80 mb-xl">Your current operational throughput is optimized for 12,000 SKUs.</p>
<div class="flex items-end gap-sm">
<span class="font-display-lg text-display-lg">84%</span>
<span class="font-label-md text-label-md opacity-60 mb-sm">Storage Capacity</span>
</div>
</div>
<div class="absolute -right-10 -bottom-10 opacity-20 group-hover:scale-110 transition-transform duration-700">
<span class="material-symbols-outlined text-[120px]">analytics</span>
</div>
</div>
</div>
<div class="lg:col-span-8">
<div class="glass-card rounded-xl overflow-hidden">
<div class="p-xl border-b border-outline-variant flex justify-between items-center bg-surface-container-low/50">
<h2 class="font-headline-sm text-headline-sm">Active Inventory</h2>
<div class="flex gap-sm">
<button class="p-sm rounded-lg hover:bg-surface-container-high transition-colors"><span class="material-symbols-outlined text-on-surface-variant">filter_list</span></button>
<button class="p-sm rounded-lg hover:bg-surface-container-high transition-colors"><span class="material-symbols-outlined text-on-surface-variant">download</span></button>
</div>
</div>
<div class="overflow-x-auto">
<table class="w-full text-left border-collapse">
<thead class="bg-surface-container-low">
<tr>
<th class="px-xl py-md font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Product</th>
<th class="px-xl py-md font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Category</th>
<th class="px-xl py-md font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Price</th>
<th class="px-xl py-md font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Stock</th>
<th class="px-xl py-md font-label-md text-label-md text-on-surface-variant uppercase tracking-wider text-right">Actions</th>
</tr>
</thead>
<tbody class="divide-y divide-outline-variant" id="product-list">
<tr class="animate-pulse">
<td class="px-xl py-xl text-center text-on-surface-variant font-body-md" colspan="5">Fetching secure inventory data...</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
</section>
</main>
</div>
<script>
        const API_URL = 'http://localhost:9090/api/products';
        const TOKEN = localStorage.getItem('token');

        if (!TOKEN) {
            window.location.href = '/login'; 
        }

        async function fetchProducts() {
            try {
                const response = await fetch(API_URL, {
                    headers: {
                        'Authorization': `Bearer ${TOKEN}`,
                        'Content-Type': 'application/json'
                    }
                });

                if (!response.ok) throw new Error('Failed to fetch');
                
                const products = await response.json();
                renderProducts(products);
            } catch (error) {
                console.error('Error fetching products:', error);
                document.getElementById('product-list').innerHTML = `
                    <tr>
                        <td colspan="5" class="px-xl py-xl text-center text-error font-body-md">
                            Failed to load products. Please check your connection or login again.
                        </td>
                    </tr>
                `;
            }
        }

        function renderProducts(products) {
            const list = document.getElementById('product-list');
            if (products.length === 0) {
                list.innerHTML = `<tr><td colspan="5" class="px-xl py-xl text-center text-on-surface-variant">No products found. Add one to start.</td></tr>`;
                return;
            }

            list.innerHTML = products.map(product => `
                <tr class="hover:bg-surface-container-low transition-colors group">
                    <td class="px-xl py-md">
                        <div class="flex items-center gap-md">
                            <div class="w-10 h-10 rounded bg-secondary/5 flex items-center justify-center text-secondary">
                                <span class="material-symbols-outlined">package_2</span>
                            </div>
                            <span class="font-body-md text-body-md font-semibold">${product.name}</span>
                        </div>
                    </td>
                    <td class="px-xl py-md">
                        <span class="px-sm py-xs bg-tertiary-fixed text-on-tertiary-fixed text-label-md rounded-full">${product.category || 'General'}</span>
                    </td>
                    <td class="px-xl py-md font-code-sm text-code-sm">$${parseFloat(product.price).toFixed(2)}</td>
                    <td class="px-xl py-md">
                        <div class="flex items-center gap-xs">
                            <div class="w-2 h-2 rounded-full ${product.stock > 10 ? 'bg-green-500' : 'bg-error'}"></div>
                            <span class="font-body-md text-body-md">${product.stock} units</span>
                        </div>
                    </td>
                    <td class="px-xl py-md text-right">
                        <button onclick="deleteProduct('${product.id}')" class="p-sm text-on-surface-variant hover:text-error transition-colors">
                            <span class="material-symbols-outlined">delete_outline</span>
                        </button>
                    </td>
                </tr>
            `).join('');
        }

        async function deleteProduct(id) {
            if (!confirm('Are you sure you want to delete this product?')) return;

            try {
                const response = await fetch(`${API_URL}/${id}`, {
                    method: 'DELETE',
                    headers: { 'Authorization': `Bearer ${TOKEN}` }
                });

                if (response.ok) {
                    fetchProducts();
                } else {
                    alert('Deletion failed. Check permissions.');
                }
            } catch (error) {
                console.error('Delete error:', error);
            }
        }

        document.getElementById('productForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = e.target.querySelector('button');
            btn.disabled = true;
            btn.innerHTML = '<span class="material-symbols-outlined animate-spin">sync</span> Saving...';

            const newProduct = {
                name: document.getElementById('prodName').value,
                price: parseFloat(document.getElementById('prodPrice').value),
                stock: parseInt(document.getElementById('prodStock').value),
                category: document.getElementById('prodCategory').value
            };

            try {
                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${TOKEN}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(newProduct)
                });

                if (response.ok) {
                    e.target.reset();
                    fetchProducts();
                } else {
                    alert('Could not save product.');
                }
            } catch (error) {
                console.error('Save error:', error);
            } finally {
                btn.disabled = false;
                btn.innerHTML = '<span class="material-symbols-outlined">check_circle</span> Save Product';
            }
        });

        // Initialize fetch
        document.addEventListener('DOMContentLoaded', fetchProducts);
    </script>
</body></html>