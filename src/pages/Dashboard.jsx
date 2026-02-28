import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Loader2, Key, Sparkles, Building2, Calculator, DollarSign, TrendingUp, Briefcase, Globe } from 'lucide-react';
import ReportDashboard from '../components/ReportDashboard';
import { generateFinancialProjectionAI } from '../services/aiService';

const Dashboard = () => {
    const [view, setView] = useState('input');
    const [isLoading, setIsLoading] = useState(false);
    const [apiData, setApiData] = useState(null);
    const [error, setError] = useState('');
    const [apiKeyOverride, setApiKeyOverride] = useState('');

    const [formData, setFormData] = useState({
        businessName: '',
        industry: 'SaaS / Technology',
        currency: 'USD',
        startingRevenue: 10000,
        growthRate: 5,
        profitMargin: 15,
        fixedAssets: 50000,
        fundRaise: 100000,
        depreciation: 'Straight-Line (5 Years)',
        forecastPeriod: 24,
    });

    const currencySymbols = {
        USD: '$', EUR: '€', GBP: '£', BDT: '৳', CAD: '$', AUD: '$', INR: '₹'
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSliderChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: Number(value) }));
    };

    const generateReport = async () => {
        setIsLoading(true);
        setError('');
        try {
            const data = await generateFinancialProjectionAI(formData, apiKeyOverride);
            setApiData(data);
            setView('report');
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    if (view === 'report' && apiData) {
        return (
            <div>
                <button
                    onClick={() => setView('input')}
                    className="fixed z-50 top-24 left-4 flex items-center gap-2 px-4 py-2 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-full shadow-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-all text-sm font-semibold"
                >
                    &larr; Back to Editor
                </button>
                <ReportDashboard formData={formData} apiData={apiData} />
            </div>
        );
    }

    return (
        <div className="pt-28 pb-40 min-h-screen bg-slate-50/50 dark:bg-slate-950 font-sans relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 dark:bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute top-[20%] right-[-10%] w-[30%] h-[50%] bg-indigo-500/10 dark:bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Premium Header */}
                <div className="mb-12 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center justify-center p-3 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 mb-6"
                    >
                        <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                            <Sparkles className="text-blue-600 dark:text-blue-400 w-6 h-6" />
                        </div>
                    </motion.div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
                        Financial <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">Projection</span>
                    </h1>
                    <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
                        Configure your business parameters below. Our deterministic engine will instantly generate a bank-grade 5-year forecast.
                    </p>
                </div>

                {error && (
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8 p-5 bg-red-50/80 dark:bg-red-900/20 backdrop-blur-sm border border-red-200 dark:border-red-800/50 rounded-2xl text-red-700 dark:text-red-400 shadow-sm">
                        <p className="font-bold flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div> Error Generating Projection</p>
                        <p className="text-sm mt-2 ml-4 opacity-90">{error}</p>

                        {(error.includes('Key') || error.includes('API')) && (
                            <div className="mt-4 ml-4 flex gap-2 w-full max-w-md">
                                <div className="relative flex-grow">
                                    <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-red-400" />
                                    <input
                                        type="password"
                                        placeholder="Paste Gemini API Key here..."
                                        value={apiKeyOverride}
                                        onChange={(e) => setApiKeyOverride(e.target.value)}
                                        className="w-full pl-9 pr-3 py-2.5 text-sm border-2 border-red-200 dark:border-red-800/50 focus:border-red-400 rounded-xl bg-white dark:bg-slate-900 outline-none transition-all shadow-inner"
                                    />
                                </div>
                            </div>
                        )}
                    </motion.div>
                )}

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="space-y-8"
                >
                    {/* SECTION 1: BUSINESS INFORMATION */}
                    <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800 rounded-3xl shadow-xl shadow-slate-200/20 dark:shadow-none overflow-hidden relative group transition-all duration-300 hover:shadow-2xl hover:shadow-blue-900/5">
                        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                        <div className="px-8 py-6 border-b border-slate-100 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/50 flex items-center gap-3">
                            <div className="p-2 bg-blue-100 dark:bg-blue-500/20 rounded-lg">
                                <Building2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            <h2 className="text-sm font-bold tracking-widest text-slate-900 dark:text-white uppercase">Business Information</h2>
                        </div>

                        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8 gap-y-10">
                            <div className="col-span-1 md:col-span-2">
                                <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                                    <Briefcase className="w-4 h-4 text-slate-400" /> Business Name
                                </label>
                                <input
                                    name="businessName"
                                    value={formData.businessName}
                                    onChange={handleInputChange}
                                    type="text"
                                    placeholder="e.g. Acme Ventures Ltd."
                                    className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:bg-white rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all dark:text-white font-medium placeholder:text-slate-400"
                                />
                            </div>

                            <div>
                                <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                                    <Globe className="w-4 h-4 text-slate-400" /> Industry
                                </label>
                                <div className="relative">
                                    <select
                                        name="industry"
                                        value={formData.industry}
                                        onChange={handleInputChange}
                                        className="w-full appearance-none px-5 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:bg-white rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all dark:text-white font-medium"
                                    >
                                        <option>SaaS / Technology</option>
                                        <option>E-Commerce / Retail</option>
                                        <option>Real Estate & PropTech</option>
                                        <option>Agency / Services</option>
                                        <option>Manufacturing & Logistics</option>
                                        <option>Healthcare & HealthTech</option>
                                        <option>Fintech</option>
                                        <option>Education / EdTech</option>
                                    </select>
                                    <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none w-5 h-5" />
                                </div>
                            </div>

                            <div>
                                <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                                    <DollarSign className="w-4 h-4 text-slate-400" /> Base Currency
                                </label>
                                <div className="relative">
                                    <select
                                        name="currency"
                                        value={formData.currency}
                                        onChange={handleInputChange}
                                        className="w-full appearance-none px-5 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:bg-white rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all dark:text-white font-medium focus:outline-none"
                                    >
                                        <option value="USD">USD ($) - US Dollar</option>
                                        <option value="EUR">EUR (€) - Euro</option>
                                        <option value="GBP">GBP (£) - British Pound</option>
                                        <option value="BDT">BDT (৳) - Bangladeshi Taka</option>
                                        <option value="CAD">CAD ($) - Canadian Dollar</option>
                                        <option value="AUD">AUD ($) - Australian Dollar</option>
                                        <option value="INR">INR (₹) - Indian Rupee</option>
                                    </select>
                                    <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none w-5 h-5" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* SECTION 2: FINANCIAL ASSUMPTIONS */}
                    <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800 rounded-3xl shadow-xl shadow-slate-200/20 dark:shadow-none overflow-hidden relative group transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-900/5">
                        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-emerald-400 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                        <div className="px-8 py-6 border-b border-slate-100 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/50 flex items-center gap-3">
                            <div className="p-2 bg-emerald-100 dark:bg-emerald-500/20 rounded-lg">
                                <Calculator className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                            </div>
                            <h2 className="text-sm font-bold tracking-widest text-slate-900 dark:text-white uppercase">Financial Metrics</h2>
                        </div>

                        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8 gap-y-10">

                            {/* Revenue */}
                            <div>
                                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">Starting Monthly Revenue</label>
                                <p className="text-xs text-slate-500 mb-3">Month 1 baseline across all streams</p>
                                <div className="relative flex items-center">
                                    <span className="absolute left-5 font-bold text-slate-400">{currencySymbols[formData.currency] || '$'}</span>
                                    <input
                                        name="startingRevenue"
                                        type="number"
                                        value={formData.startingRevenue}
                                        onChange={handleInputChange}
                                        className="w-full pl-10 pr-5 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:bg-white rounded-xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all dark:text-white font-bold text-lg"
                                    />
                                </div>
                            </div>

                            {/* Fund Raise */}
                            <div>
                                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">External Fund Raise</label>
                                <p className="text-xs text-slate-500 mb-3">Venture capital or debt financing</p>
                                <div className="relative flex items-center">
                                    <span className="absolute left-5 font-bold text-slate-400">{currencySymbols[formData.currency] || '$'}</span>
                                    <input
                                        name="fundRaise"
                                        type="number"
                                        value={formData.fundRaise}
                                        onChange={handleInputChange}
                                        className="w-full pl-10 pr-5 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:bg-white rounded-xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all dark:text-white font-bold text-lg"
                                    />
                                </div>
                            </div>

                            {/* Fixed Assets */}
                            <div>
                                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">Fixed Assets (CapEx)</label>
                                <p className="text-xs text-slate-500 mb-3">Initial capital expenditure</p>
                                <div className="relative flex items-center">
                                    <span className="absolute left-5 font-bold text-slate-400">{currencySymbols[formData.currency] || '$'}</span>
                                    <input
                                        name="fixedAssets"
                                        type="number"
                                        value={formData.fixedAssets}
                                        onChange={handleInputChange}
                                        className="w-full pl-10 pr-5 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:bg-white rounded-xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all dark:text-white font-bold text-lg"
                                    />
                                </div>
                            </div>

                            {/* Forecast Period */}
                            <div>
                                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">Forecast Horizon</label>
                                <p className="text-xs text-slate-500 mb-3">Projection length</p>
                                <div className="relative">
                                    <select
                                        name="forecastPeriod"
                                        value={formData.forecastPeriod}
                                        onChange={handleInputChange}
                                        className="w-full appearance-none px-5 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:bg-white rounded-xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all dark:text-white font-bold text-lg"
                                    >
                                        <option value={12}>12 Months (1 Year)</option>
                                        <option value={24}>24 Months (2 Years)</option>
                                        <option value={36}>36 Months (3 Years)</option>
                                        <option value={60}>60 Months (5 Years)</option>
                                    </select>
                                    <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none w-5 h-5" />
                                </div>
                            </div>

                            {/* Depreciation Schedule */}
                            <div className="col-span-1 md:col-span-2">
                                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">Depreciation Schedule</label>
                                <p className="text-xs text-slate-500 mb-3">How Fixed Assets are expensed over time</p>
                                <div className="relative">
                                    <select
                                        name="depreciation"
                                        value={formData.depreciation}
                                        onChange={handleInputChange}
                                        className="w-full appearance-none px-5 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:bg-white rounded-xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all dark:text-white font-bold text-lg"
                                    >
                                        <option>Straight-Line (5 Years)</option>
                                        <option>Straight-Line (10 Years)</option>
                                        <option>Expensed Immediately</option>
                                    </select>
                                    <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none w-5 h-5" />
                                </div>
                            </div>

                            <div className="col-span-1 md:col-span-2 pt-2 border-t border-slate-100 dark:border-slate-800/80"></div>

                            {/* Growth Rate Slider */}
                            <div className="col-span-1 md:col-span-2">
                                <div className="flex justify-between items-end mb-4">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">Monthly Growth Rate</label>
                                        <p className="text-xs text-slate-500">Compound MoM percentage</p>
                                    </div>
                                    <div className="px-4 py-1.5 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 font-bold rounded-lg border border-emerald-100 dark:border-emerald-800">
                                        {formData.growthRate}%
                                    </div>
                                </div>
                                <input
                                    type="range"
                                    min="0" max="30" step="1"
                                    name="growthRate"
                                    value={formData.growthRate}
                                    onChange={(e) => handleSliderChange(e.target.name, e.target.value)}
                                    className="w-full h-3 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500 transition-all hover:h-4"
                                />
                                <div className="flex justify-between text-xs text-slate-400 mt-2 font-medium"><span>0%</span><span>15%</span><span>30%</span></div>
                            </div>

                            {/* Margin Slider */}
                            <div className="col-span-1 md:col-span-2">
                                <div className="flex justify-between items-end mb-4">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">Net Profit Margin</label>
                                        <p className="text-xs text-slate-500">Operating margin after COGS/Opex</p>
                                    </div>
                                    <div className="px-4 py-1.5 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 font-bold rounded-lg border border-emerald-100 dark:border-emerald-800">
                                        {formData.profitMargin}%
                                    </div>
                                </div>
                                <input
                                    type="range"
                                    min="0" max="60" step="1"
                                    name="profitMargin"
                                    value={formData.profitMargin}
                                    onChange={(e) => handleSliderChange(e.target.name, e.target.value)}
                                    className="w-full h-3 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500 transition-all hover:h-4"
                                />
                                <div className="flex justify-between text-xs text-slate-400 mt-2 font-medium"><span>0%</span><span>30%</span><span>60%</span></div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* FLOATING ACTION BAR */}
            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-2xl z-40">
                <div className="bg-slate-900/90 dark:bg-black/80 backdrop-blur-xl border border-slate-700 dark:border-slate-800 p-2.5 rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] flex items-center justify-between">
                    <div className="hidden sm:block px-4 text-slate-300 text-sm font-medium">
                        Ready to process <span className="text-white font-bold bg-slate-800 px-2 py-0.5 rounded ml-1">{formData.forecastPeriod} months</span>
                    </div>
                    <motion.button
                        onClick={generateReport}
                        disabled={isLoading}
                        whileHover={!isLoading ? { scale: 1.02 } : {}}
                        whileTap={!isLoading ? { scale: 0.98 } : {}}
                        className={`w-full sm:w-auto flex-1 sm:flex-none flex justify-center items-center py-3.5 px-8 rounded-xl font-bold text-white shadow-lg transition-all ${isLoading
                            ? 'bg-slate-700 cursor-not-allowed text-slate-400'
                            : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-blue-500/25'
                            }`}
                    >
                        {isLoading ? (
                            <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Compiling Model...</>
                        ) : (
                            <><TrendingUp className="mr-2 h-5 w-5" /> Generate Projection</>
                        )}
                    </motion.button>
                </div>
            </div>

        </div>
    );
};

export default Dashboard;
