import React, { useState } from 'react';
import { useData } from '../../../context/DataContext';
import { Plus, Trash2, Tag, Percent } from 'lucide-react';

const OffersManagement = () => {
    const { offers, addOffer, deleteOffer } = useData();
    const [isFormOpen, setIsFormOpen] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        discount: '',
        description: '',
        code: '',
        color: '#ff7675'
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        addOffer(formData);
        setIsFormOpen(false);
        setFormData({ title: '', discount: '', description: '', code: '', color: '#ff7675' });
    };

    return (
        <div className="offers-management">
            <div className="admin-page-header">
                <h1>Offers Management</h1>
                <button className="btn-sm btn-primary" onClick={() => setIsFormOpen(!isFormOpen)}>
                    <Plus size={18} /> Add Offer
                </button>
            </div>

            {/* Add Offer Form */}
            {isFormOpen && (
                <div className="section-card" style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', marginBottom: '2rem', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                    <h3 style={{ marginBottom: '1rem' }}>New Offer Details</h3>
                    <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="form-group">
                            <label>Offer Title</label>
                            <input
                                type="text"
                                required
                                value={formData.title}
                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                                style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                                placeholder="e.g. Summer Sale"
                            />
                        </div>
                        <div className="form-group">
                            <label>Discount (e.g. 20% or ₹100)</label>
                            <input
                                type="text"
                                required
                                value={formData.discount}
                                onChange={e => setFormData({ ...formData, discount: e.target.value })}
                                style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                                placeholder="e.g. 20%"
                            />
                        </div>
                        <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                            <label>Description</label>
                            <input
                                type="text"
                                required
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                                style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                                placeholder="Short description of the offer"
                            />
                        </div>
                        <div className="form-group">
                            <label>Coupon Code</label>
                            <input
                                type="text"
                                required
                                value={formData.code}
                                onChange={e => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                                style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                                placeholder="e.g. SUMMER20"
                            />
                        </div>
                        <div className="form-group">
                            <label>Card Color</label>
                            <input
                                type="color"
                                value={formData.color}
                                onChange={e => setFormData({ ...formData, color: e.target.value })}
                                style={{ width: '100%', height: '45px', padding: '0.2rem', borderRadius: '6px', border: '1px solid #ddd' }}
                            />
                        </div>
                        <div style={{ gridColumn: '1 / -1' }}>
                            <button type="submit" className="btn-primary" style={{ padding: '0.8rem 1.5rem' }}>Save Offer</button>
                        </div>
                    </form>
                </div>
            )}

            {/* Offers List */}
            <div className="offers-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {offers.map(offer => (
                    <div key={offer.id} className="offer-card" style={{
                        background: offer.color,
                        color: 'white',
                        padding: '1.5rem',
                        borderRadius: '12px',
                        position: 'relative',
                        boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Percent size={20} /> {offer.discount} OFF
                                </h3>
                                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{offer.title}</h4>
                                <p style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '1rem' }}>{offer.description}</p>
                                <div style={{
                                    background: 'rgba(255,255,255,0.2)',
                                    padding: '0.4rem 0.8rem',
                                    borderRadius: '6px',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    fontWeight: 'bold',
                                    fontSize: '0.9rem'
                                }}>
                                    <Tag size={14} /> {offer.code}
                                </div>
                            </div>
                            <button
                                onClick={() => deleteOffer(offer.id)}
                                style={{ background: 'white', border: 'none', borderRadius: '50%', width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#e74c3c' }}
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default OffersManagement;
