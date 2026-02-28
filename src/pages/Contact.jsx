import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Contact = () => {
    const [formStatus, setFormStatus] = useState('idle'); // idle, submitting, success

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormStatus('submitting');
        // Simulate API call
        setTimeout(() => {
            setFormStatus('success');
            e.target.reset();
        }, 1500);
    };

    return (
        <div className="pt-24 pb-32 min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">
            {/* Header */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
                <div className="text-center max-w-3xl mx-auto">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-sm font-bold mb-6">
                        <MessageSquare size={16} /> Support & Inquiries
                    </motion.div>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">
                        Let's talk about your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">financial engine</span>.
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-slate-500 dark:text-slate-400">
                        Whether you need technical support, enterprise pricing, or custom model integrations, our team is ready to help.
                    </motion.p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Contact Info Side */}
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="space-y-8">
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-3xl shadow-sm">
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Direct Contact</h3>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 dark:text-white text-lg">Email Us</h4>
                                        <p className="text-slate-500 dark:text-slate-400 mb-2">Our friendly team is here to help.</p>
                                        <a href="mailto:support@saasfin.com" className="text-blue-600 hover:text-blue-700 font-medium">support@saasfin.com</a>
                                    </div>
                                </div>
                                <div className="h-px w-full bg-slate-100 dark:bg-slate-800/60"></div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 dark:text-white text-lg">Call Us</h4>
                                        <p className="text-slate-500 dark:text-slate-400 mb-2">Mon-Fri from 8am to 5pm (EST).</p>
                                        <a href="tel:+18005550000" className="text-blue-600 hover:text-blue-700 font-medium">+1 (800) 555-0000</a>
                                    </div>
                                </div>
                                <div className="h-px w-full bg-slate-100 dark:bg-slate-800/60"></div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 dark:text-white text-lg">HQ</h4>
                                        <p className="text-slate-500 dark:text-slate-400">
                                            100 Financial District Blvd<br />
                                            Suite 400<br />
                                            New York, NY 10005
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                            <h3 className="text-xl font-bold text-white mb-2 relative z-10">Need technical documentation?</h3>
                            <p className="text-slate-400 mb-6 relative z-10">Everything you need to know about our deterministic engine, API endpoints, and export features is available in our docs.</p>
                            <Link to="/docs" className="inline-block px-6 py-3 bg-white text-slate-900 hover:bg-slate-50 font-bold rounded-xl transition-colors relative z-10">
                                View Documentation
                            </Link>
                        </div>
                    </motion.div>

                    {/* Form Side */}
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-slate-800 p-8 md:p-10 rounded-3xl shadow-lg shadow-slate-200/50 dark:shadow-none">

                        {formStatus === 'success' ? (
                            <div className="h-full flex flex-col items-center justify-center text-center py-12">
                                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-500 rounded-full flex items-center justify-center mb-6">
                                    <CheckCircle2 size={40} />
                                </motion.div>
                                <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-4">Message Sent!</h3>
                                <p className="text-lg text-slate-500 dark:text-slate-400 mb-8 max-w-sm mx-auto">
                                    Thanks for reaching out. A member of the SaaSFin team will get back to you within 24 hours.
                                </p>
                                <button onClick={() => setFormStatus('idle')} className="px-8 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold rounded-xl transition-colors">
                                    Send another message
                                </button>
                            </div>
                        ) : (
                            <>
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Send us a message</h3>
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300">First Name</label>
                                            <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white transition-shadow" placeholder="Jane" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Last Name</label>
                                            <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white transition-shadow" placeholder="Doe" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Email Address</label>
                                        <input required type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white transition-shadow" placeholder="jane@company.com" />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Subject</label>
                                        <select className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white transition-shadow appearance-none">
                                            <option>General Inquiry</option>
                                            <option>Technical Support</option>
                                            <option>Enterprise Pricing</option>
                                            <option>Integrations</option>
                                        </select>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Message</label>
                                        <textarea required rows="4" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white transition-shadow resize-none" placeholder="How can we help you?"></textarea>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={formStatus === 'submitting'}
                                        className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-70 disabled:cursor-not-allowed text-white rounded-xl font-bold text-lg transition-colors flex items-center justify-center gap-2"
                                    >
                                        {formStatus === 'submitting' ? (
                                            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        ) : (
                                            <>
                                                Send Message <Send size={18} />
                                            </>
                                        )}
                                    </button>
                                </form>
                            </>
                        )}
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
