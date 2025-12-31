import React, { useState } from 'react';
import { useData } from '../../../context/DataContext';
import { Save, Lock, MapPin } from 'lucide-react';

const Settings = () => {
    const { contactInfo, adminCreds, updateSettings } = useData();

    const [creds, setCreds] = useState(adminCreds);
    const [contact, setContact] = useState(contactInfo);

    const handleCredsSave = (e) => {
        e.preventDefault();
        updateSettings(creds, null);
        alert('Credentials Updated!');
    };

    const handleContactSave = (e) => {
        e.preventDefault();
        updateSettings(null, contact);
        alert('Contact Info Updated!');
    };

    return (
        <div className="settings-page">
            <div className="admin-page-header">
                <h1>Settings</h1>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>

                {/* Admin Security */}
                <div className="section-card" style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>
                        <Lock size={20} color="#e17055" />
                        <h3>Admin Security</h3>
                    </div>
                    <form onSubmit={handleCredsSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div className="form-group">
                            <label>Username</label>
                            <input
                                type="text"
                                value={creds.username}
                                onChange={e => setCreds({ ...creds, username: e.target.value })}
                                style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                            />
                        </div>
                        <div className="form-group">
                            <label>New Password</label>
                            <input
                                type="password"
                                value={creds.password}
                                onChange={e => setCreds({ ...creds, password: e.target.value })}
                                style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                            />
                        </div>
                        <button type="submit" className="btn-primary" style={{ padding: '0.8rem' }}>Update Login</button>
                    </form>
                </div>

                {/* Contact Information */}
                <div className="section-card" style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>
                        <MapPin size={20} color="#0984e3" />
                        <h3>Contact Details</h3>
                    </div>
                    <form onSubmit={handleContactSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div className="form-group">
                            <label>Address</label>
                            <input
                                type="text"
                                value={contact.address}
                                onChange={e => setContact({ ...contact, address: e.target.value })}
                                style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                            />
                        </div>
                        <div className="form-group">
                            <label>Phone</label>
                            <input
                                type="text"
                                value={contact.phone}
                                onChange={e => setContact({ ...contact, phone: e.target.value })}
                                style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                            />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                value={contact.email}
                                onChange={e => setContact({ ...contact, email: e.target.value })}
                                style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                            />
                        </div>
                        <button type="submit" className="btn-primary" style={{ padding: '0.8rem', background: '#0984e3' }}>Update Contact Info</button>
                    </form>
                </div>

            </div>
        </div>
    );
};

export default Settings;
