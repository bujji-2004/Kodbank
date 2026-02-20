import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, User, Lock, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { API_URL } from '../config';

const Login = () => {
    const [formData, setFormData] = useState({
        username: '',
        password: ''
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
            await axios.post(`${API_URL}/api/login`, formData, {
                withCredentials: true // Important for cookies
            });
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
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
                <div className="flex flex-col items-center">
                    <div className="bg-indigo-500/20 p-4 rounded-full mb-4 ring-1 ring-white/30">
                        <ShieldCheck className="h-10 w-10 justify-center text-indigo-300" />
                    </div>
                    <h2 className="text-center text-4xl font-extrabold gradient-text pb-2">
                        Welcome Back
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-300">
                        Securely access your premium account. Or{' '}
                        <Link to="/register" className="font-medium text-indigo-300 hover:text-indigo-200 transition-colors">
                            create a new account
                        </Link>
                    </p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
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
                    </div>

                    {error && <div className="text-red-400 text-sm text-center bg-red-900/30 p-2 rounded-lg border border-red-500/50">{error}</div>}

                    <div>
                        <button
                            type="submit"
                            className="glass-button w-full flex justify-center py-3 px-4 rounded-lg"
                        >
                            <LogIn className="h-5 w-5 mr-2" aria-hidden="true" />
                            Authenticate
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default Login;
