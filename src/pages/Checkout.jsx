import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import Button from '../components/ui/Button';
import './Checkout.css';

const Checkout = () => {
    const { cartTotal, clearCart } = useCart();
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: '',
        payment: 'Cash on Delivery'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Order Placed Successfully! Total: ₹${cartTotal + Math.round(cartTotal * 0.05)}`);
        // Here you would send data to backend
        clearCart();
        window.location.href = '/';
    };

    return (
        <div className="checkout-page section">
            <div className="container">
                <div className="checkout-container">
                    <div className="checkout-form">
                        <h2>Details</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Name</label>
                                <input type="text" name="name" required value={formData.name} onChange={handleChange} />
                            </div>
                            <div className="form-group">
                                <label>Phone Number</label>
                                <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} />
                            </div>
                            <div className="form-group">
                                <label>Address</label>
                                <textarea name="address" required rows="3" value={formData.address} onChange={handleChange}></textarea>
                            </div>

                            <h2>Payment</h2>
                            <div className="payment-options">
                                <label className="radio-option">
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="Cash on Delivery"
                                        checked={formData.payment === 'Cash on Delivery'}
                                        onChange={handleChange}
                                    />
                                    <span>Cash on Delivery</span>
                                </label>
                                <label className="radio-option">
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="UPI"
                                        checked={formData.payment === 'UPI'}
                                        onChange={handleChange}
                                    />
                                    <span>UPI / Online</span>
                                </label>
                            </div>

                            <div className="order-total">
                                <p>Total to Pay: <strong>₹{cartTotal + Math.round(cartTotal * 0.05)}</strong></p>
                            </div>

                            <Button type="submit" variant="primary" className="w-100">
                                Place Order
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
