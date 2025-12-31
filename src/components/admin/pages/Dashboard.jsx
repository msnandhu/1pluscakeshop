import React from 'react';
import { useData } from '../../../context/DataContext';
import { ShoppingBag, TrendingUp, Users, DollarSign } from 'lucide-react';

const Dashboard = () => {
    const { products, orders } = useData();

    // Stats Calculation
    const totalProducts = products.length;
    const totalOrders = orders.length;

    // Calculate total revenue (assuming orders have a 'total' field)
    // If not, we can sum prices of items in orders if structure allows, 
    // or just mock it for now since checkout might not be saving full totals perfectly yet.
    const totalRevenue = orders.reduce((acc, order) => acc + (order.total || 0), 0);

    const stats = [
        { label: 'Total Sales', value: `₹${totalRevenue}`, icon: <DollarSign size={24} color="#00b894" /> },
        { label: 'Total Orders', value: totalOrders, icon: <ShoppingBag size={24} color="#0984e3" /> },
        { label: 'Products', value: totalProducts, icon: <TrendingUp size={24} color="#e17055" /> },
        { label: 'Active Users', value: '12', icon: <Users size={24} color="#6c5ce7" /> }, // Mock data
    ];

    return (
        <div className="admin-dashboard">
            <div className="admin-page-header">
                <h1>Dashboard</h1>
            </div>

            <div className="stats-grid">
                {stats.map((stat, index) => (
                    <div className="stat-card" key={index}>
                        <div className="stat-header" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                            <h3>{stat.label}</h3>
                            {stat.icon}
                        </div>
                        <div className="value">{stat.value}</div>
                    </div>
                ))}
            </div>

            {/* Recent Orders Preview */}
            <div className="table-container">
                <div style={{ padding: '1.5rem', borderBottom: '1px solid #eee' }}>
                    <h3>Recent Orders</h3>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Status</th>
                            <th>Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.slice(0, 5).map(order => (
                            <tr key={order.id}>
                                <td>#{order.id}</td>
                                <td>{order.customer?.name || 'Guest'}</td>
                                <td>
                                    <span style={{
                                        padding: '4px 8px',
                                        borderRadius: '4px',
                                        background: order.status === 'Completed' ? '#dff9fb' : '#ffeaa7',
                                        color: order.status === 'Completed' ? '#00b894' : '#fdcb6e',
                                        fontWeight: 'bold',
                                        fontSize: '0.85rem'
                                    }}>
                                        {order.status}
                                    </span>
                                </td>
                                <td>₹{order.total}</td>
                            </tr>
                        ))}
                        {orders.length === 0 && (
                            <tr>
                                <td colSpan="4" style={{ textAlign: 'center', color: '#999' }}>No orders yet</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Dashboard;
