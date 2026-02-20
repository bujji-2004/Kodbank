import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { LogOut, DollarSign, Send, ArrowDownToLine, ArrowUpFromLine, CreditCard, Activity, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import { API_URL } from '../config';

const Dashboard = () => {
    const [balance, setBalance] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleCheckBalance = async () => {
        setLoading(true);
        setError('');
        try {
            const res = await axios.get(`${API_URL}/api/getbalance`, { withCredentials: true });
            setBalance(res.data.balance);
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#818cf8', '#c084fc', '#e879f9', '#ffffff']
            });
            toast.success('Balance verified securely.');
        } catch (err) {
            if (err.response?.status === 401) {
                navigate('/login');
            } else {
                const errMsg = err.response?.data?.message || 'Failed to fetch balance';
                setError(errMsg);
                toast.error(errMsg);
            }
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        toast('Logging out securely...', { icon: '🔒' });
        setTimeout(() => navigate('/login'), 1000);
    };

    const triggerMockAction = (actionName) => {
        toast.success(`${actionName} initiated successfully.`);
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    // Fake transactions for premium feel
    const transactions = [
        { id: 1, title: 'Apple Store', type: 'debit', amount: '-$1,299.00', date: 'Today, 2:45 PM', icon: <CreditCard className="w-5 h-5 text-red-300" /> },
        { id: 2, title: 'Salary Deposit', type: 'credit', amount: '+$5,400.00', date: 'Yesterday, 9:00 AM', icon: <ArrowDownToLine className="w-5 h-5 text-green-300" /> },
        { id: 3, title: 'Netflix Subscription', type: 'debit', amount: '-$15.99', date: 'Feb 18, 2026', icon: <Activity className="w-5 h-5 text-purple-300" /> },
        { id: 4, title: 'Transfer to Savings', type: 'transfer', amount: '-$500.00', date: 'Feb 15, 2026', icon: <Send className="w-5 h-5 text-indigo-300" /> },
    ];

    return (
        <div className="animated-bg min-h-screen font-sans">
            <Toaster
                position="top-right"
                toastOptions={{
                    style: {
                        background: 'rgba(255, 255, 255, 0.1)',
                        backdropFilter: 'blur(10px)',
                        color: '#fff',
                        border: '1px solid rgba(255, 255, 255, 0.2)'
                    },
                }}
            />

            {/* Top Navigation */}
            <nav className="border-b border-white/10 bg-black/20 backdrop-blur-md sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-20 items-center">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                                <DollarSign className="text-white w-6 h-6" />
                            </div>
                            <h1 className="text-2xl font-bold text-white tracking-widest uppercase">KodBank <span className="text-indigo-400">Vault</span></h1>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="glass-button px-5 py-2 rounded-full flex items-center text-sm tracking-wide"
                        >
                            <LogOut className="h-4 w-4 mr-2" />
                            Sign Out
                        </button>
                    </div>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                >
                    {/* Left Column: Balance & Actions */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* Main Balance Card */}
                        <motion.div variants={itemVariants} className="glass-panel rounded-3xl p-8 relative overflow-hidden group">
                            <div className="absolute -right-20 -top-20 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-colors duration-700"></div>

                            <h2 className="text-xl text-indigo-200 font-medium mb-2 uppercase tracking-wider">Total Wealth</h2>

                            <div className="flex items-center justify-between mt-6">
                                <div>
                                    {balance !== null ? (
                                        <motion.div
                                            initial={{ scale: 0.9, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            className="space-y-2"
                                        >
                                            <p className="text-6xl font-black text-white tracking-tight">your balance is : {balance}</p>
                                            <p className="text-green-400 font-medium tracking-wide flex items-center">
                                                <ArrowUpFromLine className="w-4 h-4 mr-1" /> +2.4% this month
                                            </p>
                                        </motion.div>
                                    ) : (
                                        <div className="h-24 flex flex-col justify-center">
                                            <p className="text-5xl font-bold text-white/50 blur-sm select-none">••••••••••</p>
                                        </div>
                                    )}
                                </div>

                                <button
                                    onClick={handleCheckBalance}
                                    disabled={loading}
                                    className={`relative overflow-hidden rounded-2xl p-4 bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-300 shadow-[0_0_40px_rgba(99,102,241,0.2)] hover:shadow-[0_0_60px_rgba(168,85,247,0.4)] group ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    <Activity className={`w-8 h-8 text-white ${loading ? 'animate-spin' : 'group-hover:scale-110 transition-transform'}`} />
                                </button>
                            </div>
                            {error && <p className="text-red-400 mt-4 bg-red-900/40 p-3 rounded-xl inline-block border border-red-500/30">{error}</p>}
                        </motion.div>

                        {/* Quick Actions Grid */}
                        <motion.div variants={itemVariants} className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            <button onClick={() => triggerMockAction('Transfer')} className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center hover:bg-white/10 transition-colors group">
                                <div className="bg-indigo-500/20 p-3 rounded-full mb-3 group-hover:scale-110 transition-transform">
                                    <Send className="w-6 h-6 text-indigo-300" />
                                </div>
                                <span className="text-sm font-medium text-white tracking-wide">Transfer</span>
                            </button>
                            <button onClick={() => triggerMockAction('Deposit')} className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center hover:bg-white/10 transition-colors group">
                                <div className="bg-green-500/20 p-3 rounded-full mb-3 group-hover:scale-110 transition-transform">
                                    <ArrowDownToLine className="w-6 h-6 text-green-300" />
                                </div>
                                <span className="text-sm font-medium text-white tracking-wide">Deposit</span>
                            </button>
                            <button onClick={() => triggerMockAction('Withdraw')} className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center hover:bg-white/10 transition-colors group">
                                <div className="bg-red-500/20 p-3 rounded-full mb-3 group-hover:scale-110 transition-transform">
                                    <ArrowUpFromLine className="w-6 h-6 text-red-300" />
                                </div>
                                <span className="text-sm font-medium text-white tracking-wide">Withdraw</span>
                            </button>
                            <button onClick={() => triggerMockAction('Cards')} className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center hover:bg-white/10 transition-colors group">
                                <div className="bg-purple-500/20 p-3 rounded-full mb-3 group-hover:scale-110 transition-transform">
                                    <CreditCard className="w-6 h-6 text-purple-300" />
                                </div>
                                <span className="text-sm font-medium text-white tracking-wide">Cards</span>
                            </button>
                        </motion.div>
                    </div>

                    {/* Right Column: Transactions */}
                    <motion.div variants={itemVariants} className="glass-panel rounded-3xl p-6 h-full flex flex-col">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-xl font-bold text-white tracking-wide">Recent Activity</h3>
                            <button className="text-xs uppercase tracking-widest text-indigo-300 hover:text-white transition-colors">View All</button>
                        </div>

                        <div className="space-y-5 flex-grow">
                            {transactions.map((tx) => (
                                <div key={tx.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group">
                                    <div className="flex items-center space-x-4">
                                        <div className="bg-black/30 p-3 rounded-xl border border-white/5 group-hover:border-white/20 transition-colors">
                                            {tx.icon}
                                        </div>
                                        <div>
                                            <p className="text-white font-medium">{tx.title}</p>
                                            <p className="text-xs text-gray-400 mt-1 flex items-center"><Clock className="w-3 h-3 mr-1" /> {tx.date}</p>
                                        </div>
                                    </div>
                                    <div className={`font-bold ${tx.type === 'credit' ? 'text-green-400' : 'text-white'}`}>
                                        {tx.amount}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button className="w-full mt-6 py-3 border border-dashed border-white/20 text-white/50 rounded-xl hover:bg-white/5 hover:text-white transition-all text-sm uppercase tracking-widest">
                            Download Statement
                        </button>
                    </motion.div>

                </motion.div>
            </div>
        </div>
    );
};

export default Dashboard;
