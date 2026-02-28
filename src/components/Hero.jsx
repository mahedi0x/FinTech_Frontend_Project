import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart2, Shield, Zap, TrendingUp, Presentation, Users, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
    const navigate = useNavigate();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    const features = [
        {
            icon: <BarChart2 className="w-8 h-8 text-blue-500" />,
            title: "Bank-Grade Projections",
            desc: "Deterministic math engine powering 60-month accurate financial models. No AI hallucinations on core math."
        },
        {
            icon: <Zap className="w-8 h-8 text-indigo-500" />,
            title: "Lightning Fast Engine",
            desc: "Change variables and see instantaneous updates across all interactive P&L and Cashflow charts."
        },
        {
            icon: <Shield className="w-8 h-8 text-emerald-500" />,
            title: "Accountant Ready Data",
            desc: "Export to highly precise PDF reports and fully-formulated multi-sheet Excel files instantly."
        },
        {
            icon: <TrendingUp className="w-8 h-8 text-rose-500" />,
            title: "Interactive Dashboards",
            desc: "Visualize your growth, ROI, and Break-Even point with stunning Recharts graphics."
        },
        {
            icon: <Presentation className="w-8 h-8 text-amber-500" />,
            title: "Investor Pitch Perfect",
            desc: "Designed to look like a million-dollar company. Your numbers will look as good as your pitch."
        },
        {
            icon: <Users className="w-8 h-8 text-purple-500" />,
            title: "Multi-Scenario Planning",
            desc: "Test best-case, worst-case, and base-case scenarios side-by-side in seconds."
        }
    ];

    const testimonials = [
        {
            quote: "SaaSFin completely changed how we pitch to VCs. We generated a 5-year model in 4 minutes that an outsourced CFO wanted $5,000 to build.",
            name: "Sarah Jenkins",
            role: "Founder & CEO, TechFlow App",
            avatar: "S"
        },
        {
            quote: "The deterministic math engine is brilliant. I can trust these numbers completely because they aren't being guessed by a language model.",
            name: "Michael Chen",
            role: "Financial Analyst, Horizon Ventures",
            avatar: "M"
        },
        {
            quote: "Finally, a financial tool that actually looks like it was built in this decade. The export to Excel feature saves my team hours every week.",
            name: "Elena Rodriguez",
            role: "Director of Finance, Elevate E-Commerce",
            avatar: "E"
        }
    ];

    const steps = [
        { number: "01", title: "Configure Parameters", desc: "Select your industry, currency, and business name." },
        { number: "02", title: "Input Assumptions", desc: "Define your starting revenue, growth rate, and margins." },
        { number: "03", title: "Generate Model", desc: "Our engine instantly computes five years of financial data." },
        { number: "04", title: "Export & Pitch", desc: "Download as PDF or Excel and share with investors." }
    ];

    return (
        <div className="font-sans bg-slate-50 dark:bg-slate-950 overflow-x-hidden">

            {/* HERO SECTION */}
            <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 min-h-[90vh] flex flex-col justify-center border-b border-slate-200 dark:border-slate-800/50">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50/50 via-slate-50 to-white dark:from-slate-900 dark:via-slate-950 dark:to-slate-950">
                    <div className="absolute right-0 top-0 -translate-y-12 translate-x-1/3 blur-[120px] opacity-40 dark:opacity-20">
                        <div className="aspect-square w-[600px] rounded-full bg-gradient-to-tr from-blue-600 to-indigo-400"></div>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                    <motion.div className="text-center max-w-4xl mx-auto" variants={containerVariants} initial="hidden" animate="visible">
                        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-bold mb-8 border border-blue-200 dark:border-blue-800/50 shadow-sm">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                            </span>
                            SaaSFin Engine V2.0 is highly stable
                        </motion.div>

                        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-black tracking-tight text-slate-900 dark:text-white mb-8 leading-[1.1]">
                            Predict Financial Futures with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500 dark:from-blue-400 dark:to-indigo-300">Absolute Certainty</span>
                        </motion.h1>

                        <motion.p variants={itemVariants} className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed">
                            Stop wrestling with broken spreadsheet formulas. Build stunning, highly-accurate 60-month financial projections ready for VC pitches and bank loans in under 60 seconds.
                        </motion.p>

                        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <motion.button onClick={() => navigate('/dashboard')} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg shadow-xl shadow-blue-500/25 transition-all flex items-center justify-center gap-3 group">
                                Start Projecting Now
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </motion.button>
                            <motion.button onClick={() => navigate('/demo')} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-bold text-lg shadow-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
                                View Interactive Demo
                            </motion.button>
                        </motion.div>

                        <motion.p variants={itemVariants} className="mt-8 text-sm text-slate-500 dark:text-slate-400 font-medium flex justify-center items-center gap-2">
                            <CheckCircle2 size={16} className="text-emerald-500" /> No credit card required. Free 14-day trial.
                        </motion.p>
                    </motion.div>
                </div>
            </div>

            {/* HOW IT WORKS SECTION */}
            <div className="py-24 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-4">How It Works</h2>
                        <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl mx-auto">From blank slate to a professional, bank-ready financial model in four simple steps.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {steps.map((step, idx) => (
                            <div key={idx} className="relative group">
                                {idx < 3 && <div className="hidden md:block absolute top-8 left-[60%] w-full h-0.5 bg-slate-200 dark:bg-slate-800 z-0"></div>}
                                <div className="relative z-10 bg-slate-100 dark:bg-slate-900 w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-black text-blue-600 dark:text-blue-400 mb-6 border border-slate-200 dark:border-slate-800 group-hover:scale-110 transition-transform shadow-sm">
                                    {step.number}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{step.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* FEATURES GRID SECTION */}
            <div className="py-24 bg-slate-50 dark:bg-slate-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <h2 className="text-sm font-bold tracking-widest text-blue-600 dark:text-blue-400 uppercase mb-3">Powerful Capabilities</h2>
                        <h3 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-6">Everything you need to model success</h3>
                        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">We've distilled complex financial modeling down into a beautiful, intuitive interface that anyone can use.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-x-8 gap-y-12">
                        {features.map((feature, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all group"
                            >
                                <div className="w-16 h-16 bg-slate-50 dark:bg-slate-950 rounded-2xl flex items-center justify-center mb-6 border border-slate-100 dark:border-slate-800 group-hover:scale-110 transition-transform shadow-inner">
                                    {feature.icon}
                                </div>
                                <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                                    {feature.title}
                                </h4>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
                                    {feature.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* TESTIMONIALS SECTION */}
            <div className="py-24 bg-white dark:bg-slate-950 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Trusted by modern founders</h2>
                        <p className="text-xl text-slate-500 dark:text-slate-400">Join thousands of startups building better financial models.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {testimonials.map((test, idx) => (
                            <div key={idx} className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 p-8 rounded-3xl relative">
                                <p className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed mb-8 italic">"{test.quote}"</p>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-md">
                                        {test.avatar}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 dark:text-white">{test.name}</h4>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">{test.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
