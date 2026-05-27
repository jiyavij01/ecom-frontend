import React from 'react';

const TopNavbar = ({ onLoginClick }) => {
    const styles = {
        navbar: {
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '60px',
            backgroundColor: '#0f172a', // Dark slate background
            borderBottom: '1px solid #1e293b', 
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 24px',
            boxSizing: 'border-box',
            zIndex: 9999,
            fontFamily: 'system-ui, -apple-system, sans-serif'
        },
        leftSection: {
            display: 'flex',
            alignItems: 'center',
            gap: '32px' // Spacing between Logo and the Dashboard button
        },
        brand: {
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none',
            fontSize: '18px',
            fontWeight: '700',
            color: '#ffffff'
        },
        brandIcon: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '28px',
            height: '28px',
            backgroundColor: 'rgba(59, 130, 246, 0.2)', 
            borderRadius: '6px'
        },
        dashboardBtn: {
            background: 'none',
            border: 'none',
            fontSize: '14px',
            fontWeight: '500',
            color: '#9ca3af', // Soft grey to start
            cursor: 'pointer',
            padding: '8px 0',
            transition: 'color 0.15s',
            textDecoration: 'none'
        },
        rightActions: {
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
        },
        secBtn: {
            background: 'none',
            border: 'none',
            fontSize: '14px',
            fontWeight: '500',
            color: '#9ca3af', 
            cursor: 'pointer',
            padding: '8px 12px',
            transition: 'color 0.15s'
        },
        primBtn: {
            backgroundColor: '#2563eb',
            color: '#ffffff',
            border: 'none',
            borderRadius: '6px',
            padding: '8px 16px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'background-color 0.15s'
        }
    };

    return (
        <header style={styles.navbar}>
            {/* Left aligned: Logo + Dashboard Button Group */}
            <div style={styles.leftSection}>
                <a href="#" style={styles.brand}>
                    <div style={styles.brandIcon}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2.5">
                            <rect x="3" y="3" width="7" height="9"></rect>
                            <rect x="14" y="3" width="7" height="5"></rect>
                            <rect x="14" y="12" width="7" height="9"></rect>
                            <rect x="3" y="16" width="7" height="5"></rect>
                        </svg>
                    </div>
                    <span>InventoryPro</span>
                </a>

                {/* New Dashboard Button */}
                <button 
                    style={styles.dashboardBtn}
                    onMouseEnter={(e) => e.target.style.color = '#ffffff'}
                    onMouseLeave={(e) => e.target.style.color = '#9ca3af'}
                    onClick={() => window.location.reload()} // Quick action to return to home/overview
                >
                    Dashboard
                </button>
            </div>

            {/* Right Interactive Menu Actions */}
            <div style={styles.rightActions}>
                <button 
                    style={styles.secBtn}
                    onMouseEnter={(e) => e.target.style.color = '#ffffff'}
                    onMouseLeave={(e) => e.target.style.color = '#9ca3af'}
                >
                    Support
                </button>
                <button 
                    onClick={onLoginClick} 
                    style={styles.primBtn}
                    onMouseEnter={(e) => e.target.style.backgroundColor = '#1d4ed8'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = '#2563eb'}
                >
                    Login
                </button>
            </div>
        </header>
    );
};

export default TopNavbar;