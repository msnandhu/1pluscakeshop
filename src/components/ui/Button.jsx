import React from 'react';
import { Link } from 'react-router-dom';
import './Button.css';

const Button = ({ children, variant = 'primary', className = '', to, ...props }) => {
    if (to) {
        return (
            <Link to={to} className={`btn btn-${variant} ${className}`} {...props}>
                {children}
            </Link>
        );
    }

    return (
        <button className={`btn btn-${variant} ${className}`} {...props}>
            {children}
        </button>
    );
};

export default Button;
