import React from 'react';
import { motion } from 'framer-motion';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Button from '../components/ui/Button';
import './Cart.css';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

    if (cart.length === 0) {
        return (
            <div className="cart-page section empty-cart">
                <div className="container text-center">
                    <h2>Your Cart is Empty</h2>
                    <p>Seems like you haven't added any treats yet.</p>
                    <Button to="/menu" variant="primary">Browse Menu</Button>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-page section">
            <div className="container">
                <h2>Your Cart</h2>
                <div className="cart-content">
                    <div className="cart-items">
                        {cart.map((item, index) => (
                            <motion.div
                                layout
                                key={`${item.id}-${index}`}
                                className="cart-item"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: -100 }}
                            >
                                <div className="item-info">
                                    <h3>{item.name}</h3>
                                    <p className="item-category">{item.category}</p>
                                    {item.options && (
                                        <div className="item-options">
                                            {Object.entries(item.options).map(([key, value]) => (
                                                <span key={key}>{key}: {value}</span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <div className="item-actions">
                                    <div className="quantity-controls">
                                        <button onClick={() => updateQuantity(index, -1)}><Minus size={16} /></button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(index, 1)}><Plus size={16} /></button>
                                    </div>
                                    <div className="item-price">₹{item.price * item.quantity}</div>
                                    <button className="remove-btn" onClick={() => removeFromCart(index)}>
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h3>Order Summary</h3>
                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>₹{cartTotal}</span>
                        </div>
                        <div className="summary-row">
                            <span>Tax (5%)</span>
                            <span>₹{Math.round(cartTotal * 0.05)}</span>
                        </div>
                        <div className="summary-row total">
                            <span>Total</span>
                            <span>₹{cartTotal + Math.round(cartTotal * 0.05)}</span>
                        </div>
                        <Button to="/checkout" variant="primary" className="w-100">
                            Proceed to Checkout <ArrowRight size={18} />
                        </Button>
                        <button className="clear-cart-btn" onClick={clearCart}>Clear Cart</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
