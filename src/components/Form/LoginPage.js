import React, { useState } from 'react';

const LoginPage = ({ onLoginSuccess, onClose }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        if (onLoginSuccess) onLoginSuccess();
    };

    const styles = {
        overlay: { position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(15, 23, 42, 0.95)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 99999, fontFamily: 'system-ui, sans-serif' },
        box: { background: '#ffffff', padding: '40px', borderRadius: '12px', width: '100%', maxWidth: '400px', position: 'relative', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' },
        closeBtn: { position: 'absolute', top: '20px', right: '20px', background: '#ef4444', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
        title: { fontSize: '24px', fontWeight: '700', marginBottom: '20px', color: '#111827' },
        group: { marginBottom: '16px' },
        label: { display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#4b5563' },
        input: { width: '100%', padding: '10px', border: '1px solid #d1d5db', borderRadius: '6px', boxSizing: 'border-box' },
        submit: { width: '100%', padding: '12px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: '600', cursor: 'pointer', marginTop: '10px' }
    };

    return (
        <div style={styles.overlay}>
            <div style={styles.box}>
                <button onClick={onClose} style={styles.closeBtn}>✕ Close</button>
                <h2 style={styles.title}>Sign In</h2>
                <form onSubmit={handleLogin}>
                    <div style={styles.group}>
                        <label style={styles.label}>EMAIL ADDRESS</label>
                        <input type="email" style={styles.input} value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    <div style={styles.group}>
                        <label style={styles.label}>PASSWORD</label>
                        <input type="password" style={styles.input} value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </div>
                    <button type="submit" style={styles.submit}>Sign In</button>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;