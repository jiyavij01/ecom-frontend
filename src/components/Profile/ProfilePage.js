import React, { useState } from 'react';

const ProfilePage = () => {
    const [user] = useState({
        name: 'Harshit',
        email: 'harshit@company.com',
        role: 'Administrator',
        joinedDate: 'January 12, 2026'
    });

    const styles = {
        container: { 
            fontFamily: 'system-ui, -apple-system, sans-serif', 
            color: '#111827',
            padding: '8px'
        },
        header: { fontSize: '24px', fontWeight: '700', marginBottom: '6px' },
        subText: { color: '#6b7280', fontSize: '14px', marginBottom: '24px' },
        card: { background: '#ffffff', border: '1px solid #e5e7eb', padding: '24px', borderRadius: '8px', maxWidth: '500px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' },
        avatar: { width: '60px', height: '60px', backgroundColor: '#2563eb', color: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' },
        infoGroup: { marginBottom: '16px' },
        label: { fontSize: '12px', fontWeight: '600', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em' },
        value: { fontSize: '15px', fontWeight: '500', color: '#111827', marginTop: '4px' }
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.header}>Account Profile</h1>
            <p style={styles.subText}>Manage your personal user configuration settings.</p>
            
            <div style={styles.card}>
                <div style={styles.avatar}>{user.name.charAt(0)}</div>
                
                <div style={styles.infoGroup}>
                    <div style={styles.label}>Profile Name</div>
                    <div style={styles.value}>{user.name}</div>
                </div>
                
                <div style={styles.infoGroup}>
                    <div style={styles.label}>Email Address</div>
                    <div style={styles.value}>{user.email}</div>
                </div>
                
                <div style={styles.infoGroup}>
                    <div style={styles.label}>Access Role</div>
                    <div style={styles.value}>{user.role}</div>
                </div>

                <div style={styles.infoGroup}>
                    <div style={styles.label}>Member Since</div>
                    <div style={styles.value}>{user.joinedDate}</div>
                </div>
            </div>
        </div>
    );
};

// 🌟 THE VITAL FIX: This exact line must be clean and present!
export default ProfilePage;