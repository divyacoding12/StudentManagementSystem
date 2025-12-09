import React, { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, register } from '../utils/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        // Check for logged in user on mount
        const storedUser = JSON.parse(localStorage.getItem('user'));
        if (storedUser) setUser(storedUser);
    }, []);

    const registerUser = async (userData) => {
        try {
            const response = await register(userData);
            setUser(response.data);
            localStorage.setItem('user', JSON.stringify(response.data));
            navigate('/');
        } catch (error) {
            console.error(error);
        }
    };

    const loginUser = async (userData) => {
        try {
            const response = await login(userData);
            setUser(response.data);
            localStorage.setItem('user', JSON.stringify(response.data));
            navigate('/');
        } catch (error) {
            console.error(error);
        }
    };

    const logoutUser = () => {
        setUser(null);
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <AuthContext.Provider value={{ user, registerUser, loginUser, logoutUser }}>
            {children}
        </AuthContext.Provider>
    );
};
