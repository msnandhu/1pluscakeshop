import React, { useState } from 'react';
import { useData } from '../../../context/DataContext';
import { Save, MessageSquare } from 'lucide-react';

const ContentManagement = () => {
    const { heroData, updateHero, reviews, replyToReview } = useData();

    // Hero Local State
    const [heroForm, setHeroForm] = useState(heroData);

    // Review Reply State
    const [replyText, setReplyText] = useState({});

    const handleHeroSave = (e) => {
        e.preventDefault();
        updateHero(heroForm);
        alert('Hero Section Updated!');
    };

    const handleReplyChange = (id, text) => {
        setReplyText({ ...replyText, [id]: text });
    };

    const submitReply = (id) => {
        if (!replyText[id]) return;
        replyToReview(id, replyText[id]);
        setReplyText({ ...replyText, [id]: '' });
        alert('Reply Sent!');
    };

    return (
        <div className="content-management">
            <div className="admin-page-header">
                <h1>Content Management</h1>
            </div>

            {/* Hero Section Edit */}
            <div className="section-card" style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', marginBottom: '2rem', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>Hero Section</h3>
                <form onSubmit={handleHeroSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div className="form-group">
                        <label>Main Title</label>
                        <input
                            type="text"
                            value={heroForm.title}
                            onChange={e => setHeroForm({ ...heroForm, title: e.target.value })}
                            style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                        />
                    </div>
                    <div className="form-group">
                        <label>Highlighted Text (Must exist within Title)</label>
                        <input
                            type="text"
                            value={heroForm.highlight}
                            onChange={e => setHeroForm({ ...heroForm, highlight: e.target.value })}
                            style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                        />
                    </div>
                    <div className="form-group">
                        <label>Subtitle</label>
                        <textarea
                            value={heroForm.subtitle}
                            onChange={e => setHeroForm({ ...heroForm, subtitle: e.target.value })}
                            style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd', minHeight: '80px' }}
                        />
                    </div>
                    {/* Image Upload placeholder - In real app, this would handle file upload */}
                    <div className="form-group">
                        <label>Hero Image URL (or upload simulation)</label>
                        <input
                            type="text"
                            placeholder="Image URL..." /* Logic to handle file upload would go here in full backend */
                            style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                            disabled
                        />
                        <small style={{ color: '#666' }}>* Image upload requires backend storage. Text updates work instantly.</small>
                    </div>
                    <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start', padding: '0.8rem 1.5rem' }}>
                        <Save size={18} /> Save Hero Section
                    </button>
                </form>
            </div>

            {/* Reviews Management */}
            <div className="section-card" style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>Reviews & Replies</h3>
                <div className="reviews-list">
                    {reviews.map(review => (
                        <div key={review.id} style={{ borderBottom: '1px solid #eee', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <strong>{review.name} ({review.role})</strong>
                                <span style={{ color: '#f1c40f' }}>{'★'.repeat(review.rating)}</span>
                            </div>
                            <p style={{ fontStyle: 'italic', marginBottom: '1rem', color: '#555' }}>"{review.comment}"</p>

                            {review.reply ? (
                                <div style={{ background: '#f9f9f9', padding: '0.8rem', borderRadius: '6px', borderLeft: '3px solid #FFB300' }}>
                                    <strong>You replied:</strong> {review.reply}
                                </div>
                            ) : (
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <input
                                        type="text"
                                        placeholder="Write a reply..."
                                        value={replyText[review.id] || ''}
                                        onChange={e => handleReplyChange(review.id, e.target.value)}
                                        style={{ flex: 1, padding: '0.5rem', borderRadius: '6px', border: '1px solid #ddd' }}
                                    />
                                    <button
                                        onClick={() => submitReply(review.id)}
                                        className="btn-sm btn-edit"
                                    >
                                        <MessageSquare size={16} /> Reply
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ContentManagement;
