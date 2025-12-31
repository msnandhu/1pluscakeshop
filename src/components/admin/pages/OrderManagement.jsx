import React from 'react';
import { useData } from '../../../context/DataContext';

const OrderManagement = () => {
    const { orders, updateOrderStatus } = useData();

    const handleStatusChange = (id, newStatus) => {
        updateOrderStatus(id, newStatus);
    };

    return (
        <div className="order-management">
            <div className="admin-page-header">
                <h1>Order Management</h1>
            </div>

            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Date</th>
                            <th>Customer</th>
                            <th>Items</th>
                            <th>Total</th>
                            <th>Status Detail</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map(order => (
                            <tr key={order.id}>
                                <td>#{order.id}</td>
                                <td>{new Date(order.date).toLocaleDateString()}</td>
                                <td>
                                    <div>{order.customer?.name}</div>
                                    <small>{order.customer?.phone}</small>
                                </td>
                                <td>
                                    {order.items?.length || 0} items
                                    {/* Tooltip or expand logic could go here */}
                                </td>
                                <td>₹{order.total}</td>
                                <td>
                                    <select
                                        value={order.status}
                                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                        style={{
                                            padding: '0.4rem',
                                            borderRadius: '4px',
                                            border: '1px solid #ddd',
                                            background: order.status === 'Completed' ? '#dff9fb' : '#fff'
                                        }}
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="Processing">Processing</option>
                                        <option value="Shipped">Shipped</option>
                                        <option value="Delivered">Delivered</option>
                                        <option value="Cancelled">Cancelled</option>
                                    </select>
                                </td>
                                <td>
                                    <button className="btn-sm btn-primary">View Details</button>
                                </td>
                            </tr>
                        ))}
                        {orders.length === 0 && (
                            <tr>
                                <td colSpan="7" style={{ textAlign: 'center', padding: '2rem' }}>No orders found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default OrderManagement;
