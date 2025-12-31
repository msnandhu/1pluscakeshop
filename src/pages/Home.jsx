import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import Button from '../components/ui/Button';
import Reviews from '../components/sections/Reviews';
import Offers from '../components/sections/Offers';
import heroCake from '../assets/hero-cake.png';
import { useData } from '../context/DataContext';
import './Home.css';

const categories = [
    { id: 1, name: 'Custom Cakes', icon: '🎂', color: '#FFF3E0' },
    { id: 2, name: 'Snacks', icon: '🥪', color: '#E3F2FD' },
    { id: 3, name: 'Burgers', icon: '🍔', color: '#F3E5F5' },
    { id: 4, name: 'Desserts', icon: '🍩', color: '#FBE9E7' },
];

const Home = () => {
    const { heroData } = useData();

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container hero-content">
                    <motion.div
                        className="hero-text"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1>
                            {heroData.title.split(heroData.highlight)[0]}
                            <span className="highlight">{heroData.highlight}</span>
                            {heroData.title.split(heroData.highlight)[1]}
                        </h1>
                        <p>{heroData.subtitle}</p>
                        <div className="hero-buttons">
                            <Button to="/custom-cake" variant="primary">
                                Design Your Cake <Star size={18} />
                            </Button>
                            <Button to="/menu" variant="secondary">
                                Order Snacks <ArrowRight size={18} />
                            </Button>
                        </div>
                    </motion.div>

                    <motion.div
                        className="hero-image"
                        initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="image-blob"></div>
                        <img src={heroCake} alt="Delicious Cake" />
                    </motion.div>
                </div>
            </section>

            {/* Offers Section */}
            <Offers />

            {/* Categories Section */}
            <section className="categories-section section">
                <div className="container">
                    <motion.div
                        className="section-header text-center"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2>Our Collections</h2>
                        <p>Explore our wide range of delicious treats</p>
                    </motion.div>

                    <div className="categories-grid">
                        {categories.map((cat, index) => (
                            <motion.div
                                key={cat.id}
                                className="category-card"
                                style={{ backgroundColor: cat.color }}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                whileHover={{ y: -10 }}
                            >
                                <div className="category-icon">{cat.icon}</div>
                                <h3>{cat.name}</h3>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
            {/* Reviews Section */}
            <Reviews />
        </div>
    );
};

export default Home;
