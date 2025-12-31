import React, { useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import ProductCard from '../components/ui/ProductCard';
import { useCart } from '../context/CartContext';
import { useData } from '../context/DataContext';
import './Menu.css';

const Menu = () => {
    const { products, categories } = useData();
    const [activeCategory, setActiveCategory] = useState('All');
    const [dietFilter, setDietFilter] = useState('all'); // all, veg, non-veg
    const { addToCart } = useCart();

    const filteredProducts = products.filter(product => {
        const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
        const matchesDiet = dietFilter === 'all' || product.type === dietFilter;
        return matchesCategory && matchesDiet;
    });

    return (
        <div className="menu-page section">
            <div className="container">
                <div className="menu-header text-center">
                    <h2>Our Menu</h2>
                    <p>Freshly prepared for you</p>
                </div>

                {/* Diet Filter Toggle */}
                <div className="diet-toggle-container">
                    <div className="diet-toggle">
                        <button
                            className={`toggle-btn ${dietFilter === 'all' ? 'active' : ''}`}
                            onClick={() => setDietFilter('all')}
                        >
                            All
                        </button>
                        <button
                            className={`toggle-btn veg ${dietFilter === 'veg' ? 'active' : ''}`}
                            onClick={() => setDietFilter('veg')}
                        >
                            Veg 🥬
                        </button>
                        <button
                            className={`toggle-btn non-veg ${dietFilter === 'non-veg' ? 'active' : ''}`}
                            onClick={() => setDietFilter('non-veg')}
                        >
                            Non-Veg 🍗
                        </button>
                    </div>
                </div>

                {/* Category Filters */}
                <div className="filters">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <motion.div
                    layout
                    className="products-grid"
                >
                    {filteredProducts.map(product => (
                        <motion.div
                            layout
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            key={product.id}
                        >
                            <ProductCard product={product} onAdd={addToCart} />
                        </motion.div>
                    ))}
                    {filteredProducts.length === 0 && (
                        <div className="no-results">
                            <p>No items found for this selection.</p>
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
};

export default Menu;
