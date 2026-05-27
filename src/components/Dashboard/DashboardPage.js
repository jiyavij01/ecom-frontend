import React from 'react';

const DashboardPage = () => {
    // Operational Metrics Tracking Parameters
    const metrics = [
        { title: 'Total Gross Revenue', value: '$24,892.50', change: '+12.5% vs last month', isPositive: true },
        { title: 'Active Inventory', value: '1,420 Units', change: '5 Active Categories', isPositive: true },
        { title: 'Pending Shipments', value: '18 Orders', change: '4 processing critical', isPositive: false },
        { title: 'Fulfillment Rate', value: '98.4%', change: 'Target goal: 99.5%', isPositive: true }
    ];

    const recentActivity = [
        { id: 1, desc: 'Order ORD-8492 placed by Anjali Sharma', time: '5 mins ago', badge: 'New Order', bg: '#e0f2fe', txt: '#0369a1' },
        { id: 2, desc: 'Product "Wireless Bluetooth Headphones" stock fell below threshold', time: '1 hour ago', badge: 'Stock Alert', bg: '#fee2e2', txt: '#991b1b' },
        { id: 3, desc: 'Order ORD-6194 successfully marked as Delivered', time: '2 hours ago', badge: 'Shipped', bg: '#d1fae5', txt: '#065f46' },
        { id: 4, desc: 'New stock acquisition batch (+50 units) logged for SKU-003', time: '4 hours ago', badge: 'Inventory', bg: '#f3e8ff', txt: '#6b21a8' }
    ];

    const styles = {
        container: { fontFamily: 'system-ui, -apple-system, sans-serif', color: '#111827' },
        header: { fontSize: '24px', fontWeight: '700', marginBottom: '6px' },
        subText: { color: '#6b7280', fontSize: '14px', marginBottom: '24px' },
        gridRow: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '24px' },
        card: { background: '#ffffff', border: '1px solid #e5e7eb', padding: '20px', borderRadius: '8px' },
        cardTitle: { fontSize: '12px', color: '#6b7280', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' },
        cardValue: { fontSize: '26px', fontWeight: '700', margin: '8px 0 4px 0' },
        cardChange: (pos) => ({ fontSize: '12px', fontWeight: '500', color: pos ? '#10b981' : '#f43f5e' }),
        
        mainLayoutGrid: { display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', alignItems: 'start' },
        sectionBlock: { background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '8px', padding: '20px', marginBottom: '20px' },
        sectionTitle: { fontSize: '16px', fontWeight: '700', marginBottom: '16px', color: '#111827' },
        
        // Chart bars styling structure
        chartContainer: { display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '160px', paddingTop: '20px', paddingBottom: '10px' },
        chartBarWrapper: { display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 },
        chartBar: (height) => ({ width: '65%', height: `${height}px`, backgroundColor: '#3b82f6', borderRadius: '4px 4px 0 0', transition: 'background-color 0.2s', cursor: 'pointer' }),
        chartLabel: { fontSize: '11px', color: '#6b7280', marginTop: '8px', fontWeight: '500' },
        
        activityItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid #f3f4f6' },
        badge: (bg, color) => ({ padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '600', backgroundColor: bg, color: color }),
        
        shortcutGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' },
        shortcutBtn: { padding: '12px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', fontSize: '13px', fontWeight: '600', textAlign: 'left', color: '#334155', cursor: 'pointer', transition: 'all 0.2s' }
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.header}>Overview Dashboard</h1>
            <p style={styles.subText}>Operational metrics performance tracking summary.</p>

            {/* Metrics Counter Grid Panels */}
            <div style={styles.gridRow}>
                {metrics.map((m, idx) => (
                    <div key={idx} style={styles.card}>
                        <div style={styles.cardTitle}>{m.title}</div>
                        <div style={styles.cardValue}>{m.value}</div>
                        <div style={styles.cardChange(m.isPositive)}>{m.change}</div>
                    </div>
                ))}
            </div>

            {/* Split Structural Section Layout Blocks */}
            <div style={styles.mainLayoutGrid}>
                
                {/* Left Side Column: Sales charts graphs blocks */}
                <div>
                    <div style={styles.sectionBlock}>
                        <div style={styles.sectionTitle}>Weekly Revenue Distribution</div>
                        
                        <div style={styles.chartContainer}>
                            {[
                                { label: 'Mon', h: 45 }, { label: 'Tue', h: 85 }, 
                                { label: 'Wed', h: 120 }, { label: 'Thu', h: 60 }, 
                                { label: 'Fri', h: 145 }, { label: 'Sat', h: 110 }, 
                                { label: 'Sun', h: 30 }
                            ].map((bar, i) => (
                                <div key={i} style={styles.chartBarWrapper}>
                                    <div 
                                        style={styles.chartBar(bar.h)}
                                        onMouseEnter={(e) => e.target.style.backgroundColor = '#1d4ed8'}
                                        onMouseLeave={(e) => e.target.style.backgroundColor = '#3b82f6'}
                                    />
                                    <span style={styles.chartLabel}>{bar.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div style={styles.sectionBlock}>
                        <div style={styles.sectionTitle}>Fulfillment Health Status</div>
                        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                            <div style={{ flex: 1, height: '8px', backgroundColor: '#e2e8f0', borderRadius: '9999px', overflow: 'hidden' }}>
                                <div style={{ width: '85%', height: '100%', backgroundColor: '#10b981' }}></div>
                            </div>
                            <span style={{ fontSize: '14px', fontWeight: '700', color: '#10b981' }}>85% Capacity Peak</span>
                        </div>
                        <p style={{ fontSize: '12px', color: '#6b7280', margin: '8px 0 0 0' }}>Fulfillment lanes are operating safely within typical parameters.</p>
                    </div>
                </div>

                {/* Right Side Column: Operations Streams Logs and Action Buttons */}
                <div>
                    {/* Activity Feed stream Component block */}
                    <div style={styles.sectionBlock}>
                        <div style={styles.sectionTitle}>System Activity Stream</div>
                        <div>
                            {recentActivity.map(act => (
                                <div key={act.id} style={styles.activityItem}>
                                    <div style={{ marginRight: '8px' }}>
                                        <p style={{ margin: 0, fontSize: '13px', fontWeight: '500', lineHeight: '1.4' }}>{act.desc}</p>
                                        <span style={{ fontSize: '11px', color: '#9ca3af' }}>{act.time}</span>
                                    </div>
                                    <span style={styles.badge(act.bg, act.txt)}>{act.badge}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Fast Quick-Action Command Shortcuts button deck */}
                    <div style={styles.sectionBlock}>
                        <div style={styles.sectionTitle}>Quick Management Actions</div>
                        <div style={styles.shortcutGrid}>
                            <button 
                                style={styles.shortcutBtn}
                                onMouseEnter={(e) => { e.target.style.background = '#f1f5f9'; e.target.style.borderColor = '#cbd5e1'; }}
                                onMouseLeave={(e) => { e.target.style.background = '#f8fafc'; e.target.style.borderColor = '#e2e8f0'; }}
                            >
                                ＋ Add Product
                            </button>
                            <button 
                                style={styles.shortcutBtn}
                                onMouseEnter={(e) => { e.target.style.background = '#f1f5f9'; e.target.style.borderColor = '#cbd5e1'; }}
                                onMouseLeave={(e) => { e.target.style.background = '#f8fafc'; e.target.style.borderColor = '#e2e8f0'; }}
                            >
                                📦 Restock SKU
                            </button>
                            <button 
                                style={styles.shortcutBtn}
                                onMouseEnter={(e) => { e.target.style.background = '#f1f5f9'; e.target.style.borderColor = '#cbd5e1'; }}
                                onMouseLeave={(e) => { e.target.style.background = '#f8fafc'; e.target.style.borderColor = '#e2e8f0'; }}
                            >
                                🧾 Export Report
                            </button>
                            <button 
                                style={styles.shortcutBtn}
                                onMouseEnter={(e) => { e.target.style.background = '#f1f5f9'; e.target.style.borderColor = '#cbd5e1'; }}
                                onMouseLeave={(e) => { e.target.style.background = '#f8fafc'; e.target.style.borderColor = '#e2e8f0'; }}
                            >
                                ⚙️ Settings
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default DashboardPage;
