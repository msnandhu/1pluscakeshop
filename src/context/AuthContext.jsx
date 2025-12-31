import React, { createContext, useContext, useState, useEffect } from 'react';
import { useData } from './DataContext';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const { adminCreds } = useData();
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for saved user on load
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
            setIsAuthenticated(true);
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // 1. Check Admin Credentials
                // Use input 'email' as username for admin check
                // Check if adminCreds exists to prevent crash if DataContext isn't ready
                if (adminCreds && email === adminCreds.username && password === adminCreds.password) {
                    const adminUser = {
                        name: 'Administrator',
                        email: adminCreds.username,
                        role: 'admin',
                        avatar: 'A'
                    };
                    setUser(adminUser);
                    setIsAuthenticated(true);
                    localStorage.setItem('user', JSON.stringify(adminUser));
                    resolve(adminUser);
                    return;
                }

                // 2. Check Regular Users
                const users = JSON.parse(localStorage.getItem('users') || '[]');
                const foundUser = users.find(u => u.email === email && u.password === password);

                if (foundUser) {
                    const userWithoutPass = { ...foundUser };
                    delete userWithoutPass.password;
                    setUser(userWithoutPass);
                    setIsAuthenticated(true);
                    localStorage.setItem('user', JSON.stringify(userWithoutPass));
                    resolve(userWithoutPass);
                } else {
                    reject(new Error('Invalid credentials'));
                }
            }, 800);
        });
    };

    const signup = (userData) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const users = JSON.parse(localStorage.getItem('users') || '[]');
                const existingUser = users.find(u => u.email === userData.email);

                if (existingUser) {
                    reject(new Error('User already exists'));
                } else {
                    users.push(userData);
                    localStorage.setItem('users', JSON.stringify(users));
                    // Auto login after signup
                    const userWithoutPass = { ...userData };
                    delete userWithoutPass.password;
                    setUser(userWithoutPass);
                    setIsAuthenticated(true);
                    localStorage.setItem('user', JSON.stringify(userWithoutPass));
                    resolve(userWithoutPass);
                }
            }, 800);
        });
    };

    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
        localStorage.removeItem('user');
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, loading, login, signup, logout }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
