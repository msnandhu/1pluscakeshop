import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { Tag, Ticket, Copy } from 'lucide-react';
import { useData } from '../../context/DataContext';
import './Offers.css';

const Offers = () => {
    const { offers } = useData();

    if (!offers || offers.length === 0) return null;

    const copyCode = (code) => {
        navigator.clipboard.writeText(code);
        alert(`Coupon ${code} copied to clipboard!`);
    };

    return (
        <section className="offers-section section">
            <div className="container">
                <motion.div
                    className="section-header text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2>Specials & Offers</h2>
                    <p>Grab the best deals of the season!</p>
                </motion.div>

                <div className="offers-grid-public">
                    {offers.map((offer, index) => (
                        <motion.div
                            key={offer.id}
                            className="offer-card-public"
                            style={{
                                background: `linear-gradient(135deg, ${offer.color} 0%, ${offer.color}dd 100%)`,
                            }}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -5 }}
                        >
                            <div className="offer-content">
                                <div className="offer-icon">
                                    <Ticket size={32} color="white" />
                                </div>
                                <div className="offer-details">
                                    <h3>{offer.title}</h3>
                                    <div className="offer-discount">{offer.discount} OFF</div>
                                    <p>{offer.description}</p>
                                </div>
                            </div>
                            <div className="offer-action">
                                <div className="coupon-code">
                                    <Tag size={14} />
                                    <span>{offer.code}</span>
                                </div>
                                <button className="copy-btn" onClick={() => copyCode(offer.code)} title="Copy Code">
                                    <Copy size={16} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Offers;
