import React from 'react';

const SideNavbar = ({ activePage, onPageChange }) => {
    const styles = {
        sidebar: {
            position: 'fixed',
            top: '60px', // Sits perfectly right below your 60px dark TopNavbar
            left: 0,
            bottom: 0,
            width: '240px',
            backgroundColor: '#0f172a', // Premium dark slate theme
            borderRight: '1px solid #1e293b',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '24px 16px',
            boxSizing: 'border-box',
            zIndex: 998,
            fontFamily: 'system-ui, -apple-system, sans-serif'
        },
        sectionLabel: {
            fontSize: '11px',
            fontWeight: '700',
            color: '#64748b',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            marginBottom: '16px',
            paddingLeft: '8px'
        },
        menuList: {
            listStyle: 'none',
            padding: 0,
            margin: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '6px'
        },
        menuItem: (isActive) => ({
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '10px 12px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500',
            color: isActive ? '#ffffff' : '#94a3b8',
            backgroundColor: isActive ? '#1e293b' : 'transparent',
            transition: 'all 0.15s ease'
        }),
        footerProfile: (isActive) => ({
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px',
            borderRadius: '8px',
            borderTop: '1px solid #1e293b',
            cursor: 'pointer',
            backgroundColor: isActive ? '#1e293b' : 'transparent',
            transition: 'background-color 0.15s'
        }),
        avatar: {
            width: '32px',
            height: '32px',
            backgroundColor: '#2563eb',
            color: '#ffffff',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: '600',
            fontSize: '14px'
        },
        profileInfo: {
            display: 'flex',
            flexDirection: 'column'
        },
        profileName: (isActive) => ({
            fontSize: '14px',
            fontWeight: '600',
            margin: 0,
            color: isActive ? '#3b82f6' : '#f1f5f9'
        }),
        profileRole: {
            fontSize: '11px',
            color: '#64748b',
            margin: 0
        }
    };

    return (
        <aside style={styles.sidebar}>
            {/* Top Menu Section Links */}
            <div>
                <div style={styles.sectionLabel}>Navigation</div>
                <ul style={styles.menuList}>
                    <li 
                        style={styles.menuItem(activePage === 'overview')}
                        onClick={() => onPageChange('overview')}
                        onMouseEnter={(e) => { if(activePage !== 'overview') e.target.style.backgroundColor = '#1e293b'; }}
                        onMouseLeave={(e) => { if(activePage !== 'overview') e.target.style.backgroundColor = 'transparent'; }}
                    >
                        📊 Overview
                    </li>
                    <li 
                        style={styles.menuItem(activePage === 'products')}
                        onClick={() => onPageChange('products')}
                        onMouseEnter={(e) => { if(activePage !== 'products') e.target.style.backgroundColor = '#1e293b'; }}
                        onMouseLeave={(e) => { if(activePage !== 'products') e.target.style.backgroundColor = 'transparent'; }}
                    >
                        📦 Products
                    </li>
                    <li 
                        style={styles.menuItem(activePage === 'orders')}
                        onClick={() => onPageChange('orders')}
                        onMouseEnter={(e) => { if(activePage !== 'orders') e.target.style.backgroundColor = '#1e293b'; }}
                        onMouseLeave={(e) => { if(activePage !== 'orders') e.target.style.backgroundColor = 'transparent'; }}
                    >
                        🧾 Orders
                    </li>
                </ul>
            </div>

            {/* Bottom Footer Section: Profile Shortcut Option Panel */}
            <div 
                style={styles.footerProfile(activePage === 'profile')}
                onClick={() => onPageChange('profile')}
            >
                <div style={styles.avatar}>H</div>
                <div style={styles.profileInfo}>
                    <h4 style={styles.profileName(activePage === 'profile')}>Harshit</h4>
                    <p style={styles.profileRole}>Admin Tier</p>
                </div>
            </div>
        </aside>
    );
};

// 🌟 CRITICAL SAFE EXPORT STATEMENT 🌟
export default SideNavbar;
