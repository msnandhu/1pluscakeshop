import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

// Initial Data
const initialProducts = [
    { id: 1, name: 'Classic Cheese Burger', price: 150, category: 'Burgers', description: 'Juicy patty with fresh cheese and veggies.', type: 'non-veg' },
    { id: 2, name: 'Spicy Chicken Sandwich', price: 120, category: 'Sandwiches', description: 'Grilled chicken with spicy mayo.', type: 'non-veg' },
    { id: 3, name: 'Chocolate Truffle', price: 550, category: 'Cakes', description: 'Rich chocolate layers with ganache.', type: 'veg' },
    { id: 4, name: 'Broasted Chicken (2pc)', price: 220, category: 'Broasted Chicken', description: 'Crispy fried chicken with fries.', type: 'non-veg' },
    { id: 5, name: 'Red Velvet Slice', price: 180, category: 'Desserts', description: 'Soft red velvet sponge with cream cheese.', type: 'veg' },
    { id: 6, name: 'Bread Omelette', price: 60, category: 'Bread Omlets', description: 'Classic street style bread omelette.', type: 'non-veg' },
    { id: 7, name: 'Veggie Supreme Sandwich', price: 100, category: 'Sandwiches', description: 'Loaded with fresh vegetables and cheese.', type: 'veg' },
    { id: 8, name: 'Black Forest Cake', price: 500, category: 'Cakes', description: 'Classic black forest with cherries.', type: 'veg' },
];

const initialCategories = ['All', 'Cakes', 'Burgers', 'Sandwiches', 'Broasted Chicken', 'Desserts', 'Bread Omlets'];

const initialHero = {
    title: 'Experience the Taste of Heaven',
    subtitle: 'Premium custom cakes and delicious snacks made with love. Perfect for every celebration or just a treat for yourself.',
    highlight: 'Taste of Heaven'
};

const initialReviews = [
    {
        id: 1, name: "Priya Sharma", role: "Regular Customer", rating: 5,
        comment: "The custom cake I ordered for my daughter's birthday was absolutely stunning! Not only did it look perfect, but it tasted divine too.",
        initial: "P", reply: ""
    },
    {
        id: 2, name: "Rahul Verma", role: "Foodie", rating: 5,
        comment: "Best burgers in town! The buns are so fresh and soft. Definitely my go-to spot for evening snacks.",
        initial: "R", reply: ""
    },
    {
        id: 3, name: "Anita Desai", role: "Event Planner", rating: 4,
        comment: "Professional service and on-time delivery. The variety of toppings for custom cakes is impressive. Highly recommended!",
        initial: "A", reply: "Thank you Anita! Glad we could help."
    }
];

const initialContact = {
    address: '123 Baker Street, Cake City',
    phone: '+91 98765 43210',
    email: 'info@1pluscakes.com'
};

const initialOffers = [
    { id: 1, title: 'Summer Splash', discount: '20%', description: 'Get 20% off on all fruit cakes', code: 'SUMMER20', color: '#ff7675' },
    { id: 2, title: 'Burger Bonanza', discount: '15%', description: 'Flat 15% off on combo meals', code: 'BURGER15', color: '#74b9ff' }
];

// Admin Credentials (Mock)
const initialAdmin = {
    username: 'admin',
    password: 'password123'
};

export const DataProvider = ({ children }) => {
    // State Initialization
    const [products, setProducts] = useState(() => JSON.parse(localStorage.getItem('products')) || initialProducts);
    const [categories, setCategories] = useState(() => JSON.parse(localStorage.getItem('categories')) || initialCategories);
    const [orders, setOrders] = useState(() => JSON.parse(localStorage.getItem('orders')) || []);
    const [heroData, setHeroData] = useState(() => JSON.parse(localStorage.getItem('heroData')) || initialHero);
    const [reviews, setReviews] = useState(() => JSON.parse(localStorage.getItem('reviews')) || initialReviews);
    const [contactInfo, setContactInfo] = useState(() => JSON.parse(localStorage.getItem('contactInfo')) || initialContact);
    const [adminCreds, setAdminCreds] = useState(() => JSON.parse(localStorage.getItem('adminCreds')) || initialAdmin);
    const [offers, setOffers] = useState(() => JSON.parse(localStorage.getItem('offers')) || initialOffers);

    // Persistence Effects
    useEffect(() => localStorage.setItem('products', JSON.stringify(products)), [products]);
    useEffect(() => localStorage.setItem('categories', JSON.stringify(categories)), [categories]);
    useEffect(() => localStorage.setItem('orders', JSON.stringify(orders)), [orders]);
    useEffect(() => localStorage.setItem('heroData', JSON.stringify(heroData)), [heroData]);
    useEffect(() => localStorage.setItem('reviews', JSON.stringify(reviews)), [reviews]);
    useEffect(() => localStorage.setItem('contactInfo', JSON.stringify(contactInfo)), [contactInfo]);
    useEffect(() => localStorage.setItem('adminCreds', JSON.stringify(adminCreds)), [adminCreds]);
    useEffect(() => localStorage.setItem('offers', JSON.stringify(offers)), [offers]);

    // Actions
    const addProduct = (product) => {
        const newProduct = { ...product, id: Date.now() };
        setProducts([...products, newProduct]);
    };

    const updateProduct = (id, updatedData) => {
        setProducts(products.map(p => p.id === id ? { ...p, ...updatedData } : p));
    };

    const deleteProduct = (id) => {
        setProducts(products.filter(p => p.id !== id));
    };

    const addCategory = (category) => {
        if (!categories.includes(category)) {
            setCategories([...categories, category]);
        }
    };

    const addOrder = (order) => {
        const newOrder = { ...order, id: Date.now(), status: 'Pending', date: new Date().toISOString() };
        setOrders([newOrder, ...orders]);
    };

    const updateOrderStatus = (id, status) => {
        setOrders(orders.map(o => o.id === id ? { ...o, status } : o));
    };

    const updateHero = (newData) => {
        setHeroData({ ...heroData, ...newData });
    };

    const replyToReview = (id, reply) => {
        setReviews(reviews.map(r => r.id === id ? { ...r, reply } : r));
    };

    const updateSettings = (newCreds, newContact) => {
        if (newCreds) setAdminCreds(newCreds);
        if (newContact) setContactInfo(newContact);
    };

    const addOffer = (offer) => {
        const newOffer = { ...offer, id: Date.now() };
        setOffers([...offers, newOffer]);
    };

    const deleteOffer = (id) => {
        setOffers(offers.filter(o => o.id !== id));
    };

    const value = {
        products, categories, orders, heroData, reviews, contactInfo, adminCreds, offers,
        addProduct, updateProduct, deleteProduct, addCategory,
        addOrder, updateOrderStatus,
        updateHero, replyToReview, updateSettings,
        addOffer, deleteOffer
    };

    return (
        <DataContext.Provider value={value}>
            {children}
        </DataContext.Provider>
    );
};
