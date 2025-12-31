import React, { useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Lock, ArrowRight } from 'lucide-react';
import Button from '../components/ui/Button';
import './Auth.css';

const Login = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            await login(formData.email, formData.password).then((user) => {
                if (user.role === 'admin') {
                    navigate('/admin');
                } else {
                    const from = location.state?.from?.pathname || '/';
                    navigate(from);
                }
            });
        } catch (err) {
            setError(err.message || 'Failed to login');
            setIsLoading(false);
        }
    };

    return (
        <div className="auth-page section">
            <div className="container auth-container">
                <div className="auth-card">
                    <div className="auth-header text-center">
                        <h2>Welcome Back!</h2>
                        <p>Sign in to continue to your account</p>
                    </div>

                    {error && <div className="auth-error">{error}</div>}

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-group">
                            <label>Email or Username</label>
                            <div className="input-icon-wrapper">
                                <User size={20} className="input-icon" />
                                <input
                                    type="text"
                                    placeholder="Enter your email or username"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Password</label>
                            <div className="input-icon-wrapper">
                                <Lock size={20} className="input-icon" />
                                <input
                                    type="password"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <Button variant="primary" className="w-100" type="submit" disabled={isLoading}>
                            {isLoading ? 'Logging in...' : 'Sign In'} <ArrowRight size={20} />
                        </Button>
                    </form>

                    <div className="auth-footer text-center">
                        <p>Don't have an account? <Link to="/signup">Sign Up</Link></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
