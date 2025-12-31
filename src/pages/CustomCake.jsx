import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, X, Cake, ArrowRight } from 'lucide-react';
import Button from '../components/ui/Button';
import { useCart } from '../context/CartContext';
import './CustomCake.css';

const CustomCake = () => {
    const { addToCart } = useCart();
    const fileInputRef = useRef(null);

    const [formData, setFormData] = useState({
        weight: '1kg',
        flavor: '',
        description: '',
        image: null,
        imagePreview: null
    });

    const calculatePrice = (weight) => {
        const basePrice = 800; // Price for 1kg
        const multiplier = parseInt(weight);
        return basePrice * (multiplier || 1);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({
                    ...prev,
                    image: file,
                    imagePreview: reader.result
                }));
            };
            reader.readAsDataURL(file);
        }
    };

    const removeImage = () => {
        setFormData(prev => ({ ...prev, image: null, imagePreview: null }));
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const customProduct = {
            id: Date.now(),
            name: 'Imaginary Cake',
            price: calculatePrice(formData.weight),
            category: 'Custom Cakes',
            image: formData.imagePreview, // Store the preview URL
            description: formData.description,
            options: {
                weight: formData.weight,
                flavor: formData.flavor,
                userDescription: formData.description
            }
        };

        addToCart(customProduct, 1, customProduct.options);
        // Simple success feedback
        alert('Your Imaginary Cake has been added to the cart!');
        // Reset form or redirect could go here
        setFormData({
            weight: '1kg',
            flavor: '',
            description: '',
            image: null,
            imagePreview: null
        });
    };

    const price = calculatePrice(formData.weight);

    return (
        <div className="custom-cake-page section">
            <div className="container">
                <motion.div
                    className="builder-header text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h2>Imagine Your Cake</h2>
                    <p>Upload a photo or describe your dream cake, and we'll bake it to life.</p>
                </motion.div>

                <motion.div
                    className="form-container"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <form onSubmit={handleSubmit} className="cake-form">

                        {/* Left Column: Image Upload */}
                        <div className="form-column">
                            <div
                                className={`upload-area ${formData.imagePreview ? 'has-image' : ''}`}
                                onClick={() => fileInputRef.current.click()}
                            >
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleImageUpload}
                                    accept="image/*"
                                    hidden
                                />
                                {formData.imagePreview ? (
                                    <div className="image-preview">
                                        <img src={formData.imagePreview} alt="Cake Preview" />
                                        <button
                                            type="button"
                                            className="remove-image-btn"
                                            onClick={(e) => { e.stopPropagation(); removeImage(); }}
                                        >
                                            <X size={18} />
                                        </button>
                                    </div>
                                ) : (
                                    <div className="upload-placeholder">
                                        <Upload size={48} className="upload-icon" />
                                        <p>Click to upload a reference image</p>
                                        <span>JPG, PNG up to 5MB</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Right Column: Details */}
                        <div className="form-column details-column">
                            <div className="form-group">
                                <label>Cake Weight</label>
                                <div className="weight-options">
                                    {['1kg', '2kg', '3kg', '5kg'].map(w => (
                                        <button
                                            key={w}
                                            type="button"
                                            className={`weight-btn ${formData.weight === w ? 'active' : ''}`}
                                            onClick={() => setFormData(prev => ({ ...prev, weight: w }))}
                                        >
                                            {w}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Flavor Preference</label>
                                <input
                                    type="text"
                                    name="flavor"
                                    placeholder="e.g. Dark Chocolate, Red Velvet, Vanilla Bean..."
                                    value={formData.flavor}
                                    onChange={handleInputChange}
                                    className="form-input"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Describe Your Dream</label>
                                <textarea
                                    name="description"
                                    placeholder="Tell us about the design, colors, message on cake, or any specific theme..."
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    className="form-textarea"
                                    required
                                    rows={5}
                                ></textarea>
                            </div>

                            <div className="form-footer">
                                <div className="price-display">
                                    <span>Estimated Price:</span>
                                    <h3>₹{price}</h3>
                                </div>
                                <Button type="submit" variant="primary" className="submit-btn">
                                    Add to Cart <ArrowRight size={20} />
                                </Button>
                            </div>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default CustomCake;
