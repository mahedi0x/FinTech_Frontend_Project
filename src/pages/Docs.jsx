import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, FileSpreadsheet, Calculator, Zap, ChevronRight, HelpCircle } from 'lucide-react';

const Docs = () => {
    const [activeTab, setActiveTab] = useState('getting-started');

    const navItems = [
        { id: 'getting-started', label: 'Getting Started', icon: <Zap size={18} /> },
        { id: 'assumptions', label: 'Financial Assumptions', icon: <Calculator size={18} /> },
        { id: 'reports', label: 'Reading Reports', icon: <FileSpreadsheet size={18} /> },
        { id: 'faq', label: 'FAQ', icon: <HelpCircle size={18} /> },
    ];

    return (
        <div className="pt-24 pb-32 min-h-screen bg-slate-50 dark:bg-slate-950 font-sans flex flex-col items-center">

            {/* Header */}
            <div className="w-full max-w-6xl px-4 sm:px-6 lg:px-8 mb-12">
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-16 text-center relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-600/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CgkJPGcgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCIgb3BhY2l0eT0iMC4wNSI+CgkJCTxjaXJjbGUgY3g9IjMwIiBjeT0iMzAiIHI9IjMwIiAvPgoJCTwvZz4KCTwvc3ZnPg==')] opacity-20 mix-blend-overlay pointer-events-none"></div>

                    <div className="relative z-10 flex flex-col items-center">
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 20 }} className="p-4 bg-white/10 backdrop-blur-xl rounded-2xl mb-8 border border-white/20 shadow-xl shadow-blue-500/10">
                            <BookOpen className="w-10 h-10 text-blue-400" />
                        </motion.div>
                        <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
                            Platform <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">Documentation</span>
                        </motion.h1>
                        <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="text-xl text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
                            Master the engine. Everything you need to know about generating, understanding, and exporting your financial projections.
                        </motion.p>
                    </div>
                </div>
            </div>

            <div className="w-full max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-8">

                {/* Sidebar Nav */}
                <div className="w-full md:w-72 shrink-0">
                    <div className="sticky top-28 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-lg shadow-slate-200/50 dark:shadow-none transition-all">
                        <h3 className="text-xs font-black tracking-widest text-slate-400 dark:text-slate-500 uppercase mb-5 px-3">Contents</h3>
                        <nav className="space-y-2">
                            {navItems.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveTab(item.id)}
                                    className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl text-sm font-bold transition-all ${activeTab === item.id
                                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/25 translate-x-1'
                                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200'
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={`${activeTab === item.id ? 'text-blue-200' : 'text-slate-400 dark:text-slate-500'}`}>
                                            {item.icon}
                                        </div>
                                        {item.label}
                                    </div>
                                    {activeTab === item.id && <ChevronRight size={16} className="text-blue-200" />}
                                </button>
                            ))}
                        </nav>
                    </div>
                </div>

                {/* Content Area */}
                <div className="flex-1 min-w-0">
                    <AnimatePresence mode="wait">
                        {activeTab === 'getting-started' && (
                            <motion.div
                                key="getting-started"
                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm prose prose-slate dark:prose-invert max-w-none"
                            >
                                <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">Getting Started</h2>
                                <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                                    Welcome to SaaSFin! Generating your first financial model takes only a few seconds. Our engine uses an advanced deterministic calculation model to project up to 60 months of financial activity based on just 7 core inputs.
                                </p>
                                <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 mb-8">
                                    <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2"><div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm">1</div> Create your framework</h3>
                                    <p className="text-slate-600 dark:text-slate-400 mb-0">Navigate to the Dashboard and provide your business name, target industry, and preferred base currency. This metadata helps benchmark your reports.</p>
                                </div>
                                <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 mb-8">
                                    <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2"><div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm">2</div> Input Financial Assumptions</h3>
                                    <p className="text-slate-600 dark:text-slate-400 mb-0">Slide the levers for growth rate and margins, and input your fixed assets and capital raised. These are the fundamental drivers of your model.</p>
                                </div>
                                <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
                                    <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2"><div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm">3</div> Generate Projection</h3>
                                    <p className="text-slate-600 dark:text-slate-400 mb-0">Click the generate button to securely compile your 5-year model. Our deterministic matrices compute compounding curves instantly.</p>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'assumptions' && (
                            <motion.div
                                key="assumptions"
                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm prose prose-slate dark:prose-invert max-w-none"
                            >
                                <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">Financial Assumptions Explained</h2>

                                <div className="space-y-8">
                                    <div>
                                        <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200">Starting Monthly Revenue</h4>
                                        <p className="text-slate-600 dark:text-slate-400">The baseline amount of revenue generated in Month 1. All growth compound calculations begin from this number.</p>
                                    </div>

                                    <div className="h-px bg-slate-200 dark:bg-slate-800 w-full"></div>

                                    <div>
                                        <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200">Monthly Growth Rate</h4>
                                        <p className="text-slate-600 dark:text-slate-400">The Month-over-Month (MoM) compound growth rate applied strictly to revenue. E.g. A 5% rate means Month 2 revenue = Month 1 * 1.05.</p>
                                    </div>

                                    <div className="h-px bg-slate-200 dark:bg-slate-800 w-full"></div>

                                    <div>
                                        <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200">Net Profit Margin</h4>
                                        <p className="text-slate-600 dark:text-slate-400">The percentage of revenue that remains as operating profit after subtracting Cost of Goods Sold (COGS) and Operating Expenses (OpEx). Excludes depreciation.</p>
                                    </div>

                                    <div className="h-px bg-slate-200 dark:bg-slate-800 w-full"></div>

                                    <div>
                                        <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200">Depreciation Schedule</h4>
                                        <p className="text-slate-600 dark:text-slate-400">Determines how Capital Expenditures (Fixed Assets) are expensed over time. "Straight-line 5 Years" divides the asset cost evenly across 60 months, reducing the taxable Net Income.</p>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'reports' && (
                            <motion.div
                                key="reports"
                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm prose prose-slate dark:prose-invert max-w-none"
                            >
                                <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">Reading the Reports</h2>
                                <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
                                    Once generated, the Dashboard will switch to the Report View, offering 5 distinct lenses through which to analyze your data.
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="p-5 border border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50 dark:bg-slate-950">
                                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2">1. Overview</h4>
                                        <p className="text-sm text-slate-500">Visual charts of Revenue vs. Profit mapping and Cash Position liquidity tracking.</p>
                                    </div>
                                    <div className="p-5 border border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50 dark:bg-slate-950">
                                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2">2. Monthly</h4>
                                        <p className="text-sm text-slate-500">Highly granular, bank-style table breaking down the P&L and metrics for every single month.</p>
                                    </div>
                                    <div className="p-5 border border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50 dark:bg-slate-950">
                                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2">3. Annual</h4>
                                        <p className="text-sm text-slate-500">A rolled-up view summarizing performance into 12-month trailing (TTM) fiscal years.</p>
                                    </div>
                                    <div className="p-5 border border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50 dark:bg-slate-950">
                                        <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-2">4. Cashflow</h4>
                                        <p className="text-sm text-slate-500">Tracks exactly how much liquid cash is remaining in the bank account month by month.</p>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'faq' && (
                            <motion.div
                                key="faq"
                                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}
                                className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-3xl p-8 md:p-12 shadow-lg shadow-slate-200/50 dark:shadow-none"
                            >
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-bold mb-8 border border-slate-200 dark:border-slate-700">
                                    <HelpCircle size={16} /> Knowledge Base
                                </div>
                                <h2 className="text-3xl md:text-4xl font-black mb-10 text-slate-900 dark:text-white tracking-tight">Frequently Asked Questions</h2>

                                <div className="space-y-6">
                                    <div className="p-8 bg-slate-50 dark:bg-slate-950/50 rounded-2xl border border-slate-100 dark:border-slate-800/60">
                                        <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                                            How is the Math engine built?
                                        </h4>
                                        <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed pl-5">SaaSFin utilizes a proprietary deterministic frontend engine. Unlike standard AI products which hallucinate numbers over extended periods, our engine calculates strict compound algorithms mathematically first, guaranteeing 100% accurate P&L statements.</p>
                                    </div>

                                    <div className="p-8 bg-slate-50 dark:bg-slate-950/50 rounded-2xl border border-slate-100 dark:border-slate-800/60">
                                        <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                                            Are my projections saved?
                                        </h4>
                                        <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed pl-5">If you are a registered user, you can export your session's model via the PDF or Excel export functions. Backend cloud storage is rolling out in V2.</p>
                                    </div>

                                    <div className="p-8 bg-slate-50 dark:bg-slate-950/50 rounded-2xl border border-slate-100 dark:border-slate-800/60">
                                        <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                                            How does the Break-Even calculation work?
                                        </h4>
                                        <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed pl-5">Break-even evaluates your cumulative cash flow against your Initial Invested Capital (Fund Raise + CapEx). It flags the first month where cumulative net cash turns organically positive.</p>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

            </div>
        </div>
    );
};

export default Docs;
