import React, { useState } from 'react';
import { useData } from '../../../context/DataContext';
import { Plus, Trash2, Edit2, X } from 'lucide-react';

const ProductManagement = () => {
    const { products, categories, addProduct, deleteProduct, updateProduct } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        category: 'Cakes',
        type: 'veg', // veg or non-veg
        description: ''
    });

    const resetForm = () => {
        setFormData({ name: '', price: '', category: 'Cakes', type: 'veg', description: '' });
        setEditingProduct(null);
    };

    const handleOpenModal = (product = null) => {
        if (product) {
            setEditingProduct(product);
            setFormData(product);
        } else {
            resetForm();
        }
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const productPayload = {
            ...formData,
            price: Number(formData.price) // Ensure price is number
        };

        if (editingProduct) {
            updateProduct(editingProduct.id, productPayload);
        } else {
            addProduct(productPayload);
        }
        setIsModalOpen(false);
        resetForm();
    };

    return (
        <div className="product-management">
            <div className="admin-page-header">
                <h1>Products</h1>
                <button className="btn-sm btn-primary" onClick={() => handleOpenModal()}>
                    <Plus size={18} /> Add Product
                </button>
            </div>

            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Type</th>
                            <th>Price</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(product => (
                            <tr key={product.id}>
                                <td>{product.name}</td>
                                <td>{product.category}</td>
                                <td>
                                    <span style={{ fontSize: '1.2rem' }}>
                                        {product.type === 'veg' ? '🥬' : '🍗'}
                                    </span>
                                    {' '}{product.type === 'veg' ? 'Veg' : 'Non-Veg'}
                                </td>
                                <td>₹{product.price}</td>
                                <td>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button className="btn-sm btn-edit" onClick={() => handleOpenModal(product)}>
                                            <Edit2 size={16} />
                                        </button>
                                        <button className="btn-sm btn-danger" onClick={() => deleteProduct(product.id)}>
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="modal-overlay" style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000
                }}>
                    <div className="modal-content" style={{
                        background: 'white', padding: '2rem', borderRadius: '12px', width: '500px', maxWidth: '90%'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                            <h2>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
                            <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div className="form-group">
                                <label>Product Name</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div className="form-group">
                                    <label>Price (₹)</label>
                                    <input
                                        type="number"
                                        required
                                        value={formData.price}
                                        onChange={e => setFormData({ ...formData, price: e.target.value })}
                                        style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Category</label>
                                    <select
                                        value={formData.category}
                                        onChange={e => setFormData({ ...formData, category: e.target.value })}
                                        style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                                    >
                                        {categories.map(cat => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Type</label>
                                <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <input
                                            type="radio"
                                            name="type"
                                            value="veg"
                                            checked={formData.type === 'veg'}
                                            onChange={e => setFormData({ ...formData, type: e.target.value })}
                                        />
                                        Veg 🥬
                                    </label>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <input
                                            type="radio"
                                            name="type"
                                            value="non-veg"
                                            checked={formData.type === 'non-veg'}
                                            onChange={e => setFormData({ ...formData, type: e.target.value })}
                                        />
                                        Non-Veg 🍗
                                    </label>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd', minHeight: '80px' }}
                                />
                            </div>

                            <button type="submit" className="btn-primary" style={{ padding: '1rem', marginTop: '1rem', fontWeight: 'bold' }}>
                                {editingProduct ? 'Update Product' : 'Save Product'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductManagement;
