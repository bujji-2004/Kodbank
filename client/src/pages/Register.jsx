import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, Mail, Lock, User, Phone, Hash } from 'lucide-react';
import { motion } from 'framer-motion';
import { API_URL } from '../config';

const Register = () => {
    const [formData, setFormData] = useState({
        uid: '',
        username: '',
        email: '',
        password: '',
        phone: '',
        role: 'customer'
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await axios.post(`${API_URL}/api/register`, formData);
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="animated-bg min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-md w-full glass-panel rounded-2xl p-8 space-y-8"
            >
                <div>
                    <h2 className="mt-2 text-center text-4xl font-extrabold gradient-text pb-2">
                        Create an Account
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-300">
                        Join the future of banking. Or{' '}
                        <Link to="/login" className="font-medium text-indigo-300 hover:text-indigo-200 transition-colors">
                            sign in here
                        </Link>
                    </p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div className="relative">
                            <Hash className="absolute top-3 left-3 text-indigo-300 h-5 w-5" />
                            <input
                                name="uid"
                                type="number"
                                required
                                className="glass-input block w-full pl-10 pr-3 py-2 rounded-lg sm:text-sm"
                                placeholder="Unique ID (Numbers only)"
                                value={formData.uid}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="relative">
                            <User className="absolute top-3 left-3 text-indigo-300 h-5 w-5" />
                            <input
                                name="username"
                                type="text"
                                required
                                className="glass-input block w-full pl-10 pr-3 py-2 rounded-lg sm:text-sm"
                                placeholder="Username"
                                value={formData.username}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="relative">
                            <Mail className="absolute top-3 left-3 text-indigo-300 h-5 w-5" />
                            <input
                                name="email"
                                type="email"
                                required
                                className="glass-input block w-full pl-10 pr-3 py-2 rounded-lg sm:text-sm"
                                placeholder="Email address"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="relative">
                            <Phone className="absolute top-3 left-3 text-indigo-300 h-5 w-5" />
                            <input
                                name="phone"
                                type="tel"
                                required
                                className="glass-input block w-full pl-10 pr-3 py-2 rounded-lg sm:text-sm"
                                placeholder="Phone Number"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="relative">
                            <Lock className="absolute top-3 left-3 text-indigo-300 h-5 w-5" />
                            <input
                                name="password"
                                type="password"
                                required
                                className="glass-input block w-full pl-10 pr-3 py-2 rounded-lg sm:text-sm"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="relative">
                            <User className="absolute top-3 left-3 text-indigo-300 h-5 w-5" />
                            <select
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                className="glass-input block w-full pl-10 pr-3 py-2 rounded-lg sm:text-sm appearance-none"
                            >
                                <option value="customer" className="bg-gray-800 text-white">Customer (Default)</option>
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-indigo-300">
                                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                            </div>
                        </div>
                    </div>

                    {error && <div className="text-red-400 text-sm text-center bg-red-900/30 p-2 rounded-lg border border-red-500/50">{error}</div>}

                    <div>
                        <button
                            type="submit"
                            className="glass-button w-full flex justify-center py-3 px-4 rounded-lg"
                        >
                            <UserPlus className="h-5 w-5 mr-2" aria-hidden="true" />
                            Create Premium Account
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default Register;
