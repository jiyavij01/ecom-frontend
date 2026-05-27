import React, { useState } from 'react';

const INITIAL_ORDERS = [
    { id: 'ORD-8492', date: '2026-05-24', customer: 'Anjali Sharma', items: '2x Wireless Mouse', total: 49.98, status: 'Pending' },
    { id: 'ORD-7310', date: '2026-05-23', customer: 'Rajesh Patel', items: '1x Ergonomic Chair', total: 189.50, status: 'Shipped' }
];

const OrdersPage = () => {
    const [orders] = useState(INITIAL_ORDERS);

    return (
        <div style={{ fontFamily: 'system-ui, sans-serif' }}>
            <h2 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '16px' }}>Orders Log</h2>
            <div style={{ background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '8px', overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
                    <thead>
                        <tr style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
                            <th style={{ padding: '12px' }}>Order ID</th>
                            <th style={{ padding: '12px' }}>Customer</th>
                            <th style={{ padding: '12px' }}>Items</th>
                            <th style={{ padding: '12px' }}>Total</th>
                            <th style={{ padding: '12px' }}>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map(o => (
                            <tr key={o.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                                <td style={{ padding: '12px', fontFamily: 'monospace', fontWeight: 'bold' }}>{o.id}</td>
                                <td style={{ padding: '12px' }}>{o.customer}</td>
                                <td style={{ padding: '12px', color: '#4b5563' }}>{o.items}</td>
                                <td style={{ padding: '12px', fontWeight: 'bold' }}>${o.total.toFixed(2)}</td>
                                <td style={{ padding: '12px' }}><span style={{ padding: '4px 8px', borderRadius: '12px', fontSize: '12px', background: '#fef3c7', color: '#b45309', fontWeight: '600' }}>{o.status}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default OrdersPage;