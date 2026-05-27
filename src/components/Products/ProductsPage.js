import React, { useState, useEffect } from 'react';

const ProductsPage = () => {
    const [products, setProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    // Form State for creating a new product
    const [newProduct, setNewProduct] = useState({
        name: '', SKU: '', category: '', price: '', stock: ''
    });

    // 🌐 BACKEND CONFIGURATION URL
    // Change port 5000 to match whatever your backend server runs on (e.g., 3000, 8080)
    const API_URL = 'http://localhost:5000/api/products'; 

    // Fetch initial inventory data records from API database connection hook
    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await fetch(API_URL);
            if (response.ok) {
                const data = await response.json();
                setProducts(data);
            }
        } catch (error) {
            console.error("Error fetching database records:", error);
            // Fallback mock items if your local backend port is currently offline
            setProducts([
                { id: 1, name: 'Wireless Headphones (Fallback)', SKU: 'SKU-001', category: 'Electronics', price: 89.99, stock: 45 }
            ]);
        } finally {
            setLoading(false);
        }
    };

    // 🧾 SUBMIT NEW PRODUCT DISPATCH HOOK TO BACKEND
    const handleAddProductSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token'); // Retrieve JWT authorization token if required by backend
            
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': token ? `Bearer ${token}` : ''
                },
                body: JSON.stringify({
                    name: newProduct.name,
                    SKU: newProduct.SKU,
                    category: newProduct.category,
                    price: parseFloat(newProduct.price),
                    stock: parseInt(newProduct.stock, 10)
                })
            });

            if (response.ok) {
                alert('Product saved to database successfully!');
                setIsModalOpen(false);
                setNewProduct({ name: '', SKU: '', category: '', price: '', stock: '' });
                fetchProducts(); // Refresh records log view
            } else {
                alert('Server validation rejected entry creation.');
            }
        } catch (error) {
            console.error("Transmission error:", error);
            alert("Could not connect to the database API container.");
        }
    };

    const filtered = products.filter(p => 
        p.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
        p.SKU?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const styles = {
        container: { fontFamily: 'system-ui, sans-serif' },
        actionBar: { display: 'flex', gap: '16px', marginBottom: '20px' },
        input: { flex: 1, padding: '12px', borderRadius: '6px', border: '1px solid #d1d5db', boxSizing: 'border-box' },
        addBtn: { backgroundColor: '#2563eb', color: '#fff', border: 'none', padding: '0 24px', borderRadius: '6px', fontWeight: '600', cursor: 'pointer' },
        grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '16px' },
        card: { background: '#fff', border: '1px solid #e5e7eb', padding: '16px', borderRadius: '8px' },
        modalOverlay: { position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(15, 23, 42, 0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 99999 },
        modalBox: { background: '#ffffff', padding: '30px', borderRadius: '12px', width: '100%', maxWidth: '450px' },
        formGroup: { marginBottom: '14px' },
        formLabel: { display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '4px', color: '#4b5563' },
        formInput: { width: '100%', padding: '10px', border: '1px solid #d1d5db', borderRadius: '6px', boxSizing: 'border-box' }
    };

    return (
        <div style={styles.container}>
            <h2 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '16px' }}>Products Inventory Database</h2>
            
            <div style={styles.actionBar}>
                <input 
                    type="text" 
                    placeholder="Search by name or SKU..." 
                    value={searchTerm} 
                    onChange={(e) => setSearchTerm(e.target.value)} 
                    style={styles.input}
                />
                <button style={styles.addBtn} onClick={() => setIsModalOpen(true)}>＋ Add Product</button>
            </div>

            {loading ? <p>Querying cluster data logs...</p> : (
                <div style={styles.grid}>
                    {filtered.map((p, idx) => (
                        <div key={p._id || p.id || idx} style={styles.card}>
                            <span style={{ fontSize: '11px', color: '#2563eb', fontWeight: '600' }}>{p.category}</span>
                            <h4 style={{ margin: '6px 0', fontSize: '16px' }}>{p.name}</h4>
                            <p style={{ color: '#9ca3af', fontFamily: 'monospace', fontSize: '12px', margin: '0 0 12px 0' }}>{p.SKU}</p>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                                <span>${Number(p.price).toFixed(2)}</span>
                                <span style={{ color: '#4b5563', fontSize: '13px' }}>{p.stock} units</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* POP-UP FORM DIALOG MODAL LAYOUT */}
            {isModalOpen && (
                <div style={styles.modalOverlay}>
                    <div style={styles.modalBox}>
                        <h3 style={{ margin: '0 0 20px 0' }}>Register New Stock SKU</h3>
                        <form onSubmit={handleAddProductSubmit}>
                            <div style={styles.formGroup}>
                                <label style={styles.formLabel}>PRODUCT NAME</label>
                                <input type="text" style={styles.formInput} required value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} />
                            </div>
                            <div style={styles.formGroup}>
                                <label style={styles.formLabel}>SKU SERIAL CODE</label>
                                <input type="text" style={styles.formInput} required value={newProduct.SKU} onChange={e => setNewProduct({...newProduct, SKU: e.target.value})} />
                            </div>
                            <div style={styles.formGroup}>
                                <label style={styles.formLabel}>CATEGORY</label>
                                <input type="text" style={styles.formInput} required value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})} />
                            </div>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <div style={styles.formGroup}>
                                    <label style={styles.formLabel}>PRICE ($)</label>
                                    <input type="number" step="0.01" style={styles.formInput} required value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} />
                                </div>
                                <div style={styles.formGroup}>
                                    <label style={styles.formLabel}>STOCK VOLUME</label>
                                    <input type="number" style={styles.formInput} required value={newProduct.stock} onChange={e => setNewProduct({...newProduct, stock: e.target.value})} />
                                </div>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '20px' }}>
                                <button type="button" onClick={() => setIsModalOpen(false)} style={{ padding: '10px 16px', border: '1px solid #d1d5db', background: '#fff', borderRadius: '6px', cursor: 'pointer' }}>Cancel</button>
                                <button type="submit" style={{ padding: '10px 16px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Save To Database</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductsPage;