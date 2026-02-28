import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Twitter, Github, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8 font-sans mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="md:col-span-1">
                        <Link to="/" className="flex items-center gap-2 mb-4 group inline-flex">
                            <div className="bg-blue-600 p-1.5 rounded-lg group-hover:scale-110 transition-transform">
                                <Zap className="text-white w-5 h-5" />
                            </div>
                            <span className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
                                SaaS<span className="text-blue-600">Fin</span>
                            </span>
                        </Link>
                        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">
                            The determinist financial projection engine built for ambitious founders and investors. See the future of your company in seconds.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="text-slate-400 hover:text-blue-500 transition-colors">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="text-slate-400 hover:text-blue-500 transition-colors">
                                <Github size={18} />
                            </a>
                            <a href="#" className="text-slate-400 hover:text-blue-500 transition-colors">
                                <Linkedin size={18} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 dark:text-white mb-4">Product</h4>
                        <ul className="space-y-3">
                            <li><Link to="/features" className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 text-sm transition-colors">Features</Link></li>
                            <li><Link to="/pricing" className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 text-sm transition-colors">Pricing</Link></li>
                            <li><Link to="/demo" className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 text-sm transition-colors">Interactive Demo</Link></li>
                            <li><Link to="/changelog" className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 text-sm transition-colors">Changelog</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 dark:text-white mb-4">Resources</h4>
                        <ul className="space-y-3">
                            <li><Link to="/docs" className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 text-sm transition-colors">Documentation</Link></li>
                            <li><a href="#" className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 text-sm transition-colors">Financial Models</a></li>
                            <li><a href="#" className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 text-sm transition-colors">Founder's Blog</a></li>
                            <li><Link to="/contact" className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 text-sm transition-colors">Help Center / Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 dark:text-white mb-4">Legal</h4>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 text-sm transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 text-sm transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 text-sm transition-colors">Cookie Policy</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-200 dark:border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-400 dark:text-slate-500 text-sm">
                        &copy; {new Date().getFullYear()} SaaSFin Technologies. All rights reserved.
                    </p>
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        All systems operational
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
