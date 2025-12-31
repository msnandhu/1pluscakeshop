import React from 'react';
import { Cake, Instagram, Facebook, Phone, Mail, MapPin } from 'lucide-react';
import { useData } from '../../context/DataContext';
import './Footer.css';

const Footer = () => {
    const { contactInfo } = useData();

    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-section">
                    <div className="logo footer-logo">
                        <Cake className="logo-icon" />
                        <span>1+ Cake Shop</span>
                    </div>
                    <p>Delight in every bite. Custom cakes, snacks, and more created with love and passion.</p>
                    <div className="social-links">
                        <a href="#" className="social-icon"><Instagram size={20} /></a>
                        <a href="#" className="social-icon"><Facebook size={20} /></a>
                    </div>
                </div>

                <div className="footer-section">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/menu">Menu</a></li>
                        <li><a href="/custom-cake">Custom Cake</a></li>
                        <li><a href="/about">About Us</a></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3>Contact Us</h3>
                    <ul className="contact-list">
                        <li><MapPin size={18} /> {contactInfo.address}</li>
                        <li><Phone size={18} /> {contactInfo.phone}</li>
                        <li><Mail size={18} /> {contactInfo.email}</li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3>Opening Hours</h3>
                    <ul className="hours-list">
                        <li>Mon - Fri: 9:00 AM - 10:00 PM</li>
                        <li>Sat - Sun: 10:00 AM - 11:00 PM</li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2024 1+ Cake Shop. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
