import React from 'react';
import { Plus } from 'lucide-react';
import Button from './Button';
import './ProductCard.css';

const ProductCard = ({ product, onAdd }) => {
    return (
        <div className="product-card">
            <div className="product-image">
                {/* Placeholder or real image */}
                <div className="image-placeholder" style={{ background: '#f5f5f5', height: '200px', borderRadius: '15px' }}>
                    {/* If we had images, we'd put them here. For now, text/icon */}
                    <span style={{ fontSize: '3rem', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                        {product.category === 'Cakes' ? '🎂' : product.category === 'Burgers' ? '🍔' : '🥪'}
                    </span>
                </div>
            </div>
            <div className="product-info">
                <h3>{product.name}</h3>
                <p className="product-desc">{product.description}</p>
                <div className="product-footer">
                    <span className="price">₹{product.price}</span>
                    <button className="add-btn" onClick={() => onAdd(product)}>
                        <Plus size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
