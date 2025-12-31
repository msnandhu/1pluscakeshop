import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useData } from '../../context/DataContext';
import './Reviews.css';

const Reviews = () => {
    const { reviews } = useData();

    return (
        <section className="reviews-section section">
            <div className="container">
                <motion.div
                    className="reviews-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2>What Our Customers Say</h2>
                    <p>Don't just take our word for it</p>
                </motion.div>

                <div className="reviews-grid">
                    {reviews.map((review, index) => (
                        <motion.div
                            key={review.id}
                            className="review-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <div className="review-rating">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
                                ))}
                            </div>
                            <p className="review-text">"{review.comment}"</p>
                            {review.reply && (
                                <div className="review-reply">
                                    <strong>Reply:</strong> {review.reply}
                                </div>
                            )}
                            <div className="reviewer-info">
                                <div className="reviewer-avatar">{review.initial}</div>
                                <div className="reviewer-details">
                                    <h4>{review.name}</h4>
                                    <span>{review.role}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Reviews;
