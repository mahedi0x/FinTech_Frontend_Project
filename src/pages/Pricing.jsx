import React from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Building2, Crown } from 'lucide-react';

const Pricing = () => {
    const plans = [
        {
            name: 'Starter',
            description: 'Perfect for early-stage startups analyzing their first metrics.',
            price: '$29',
            period: '/month',
            icon: <Zap className="w-8 h-8 text-blue-500 mb-4" />,
            features: [
                'Up to 3 Financial Projections',
                '24-Month Forecast Horizon',
                'Export to PDF',
                'Basic AI Assistant',
                'Standard Email Support'
            ],
            buttonText: 'Get Started',
            popular: false
        },
        {
            name: 'Professional',
            description: 'Ideal for growing businesses needing advanced financial tools.',
            price: '$79',
            period: '/month',
            icon: <Building2 className="w-8 h-8 text-indigo-500 mb-4" />,
            features: [
                'Unlimited Financial Projections',
                '60-Month (5 Year) Horizon',
                'Export to Excel & PDF',
                'Advanced AI Financial Modeler',
                'Priority 24/7 Support',
                'Custom Branding Options'
            ],
            buttonText: 'Start Free Trial',
            popular: true
        },
        {
            name: 'Enterprise',
            description: 'For large organizations requiring custom bank-grade analysis.',
            price: '$199',
            period: '/month',
            icon: <Crown className="w-8 h-8 text-emerald-500 mb-4" />,
            features: [
                'Everything in Professional',
                'Multi-Entity Consolidation',
                'API Access for Integrations',
                'Dedicated Account Manager',
                'Custom AI Model Training',
                'White-Label Dashboard'
            ],
            buttonText: 'Contact Sales',
            popular: false
        }
    ];

    return (
        <div className="min-h-screen pt-32 pb-20 bg-slate-50 dark:bg-slate-950 font-sans">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight"
                    >
                        Simple, transparent pricing
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-slate-500 dark:text-slate-400"
                    >
                        No hidden fees. Choose the plan that best fits the scale of your business and start generating bank-grade financial models today.
                    </motion.p>
                </div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-4">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.15 + 0.2 }}
                            className={`relative flex flex-col p-8 rounded-3xl bg-white dark:bg-slate-900 border ${plan.popular
                                    ? 'border-indigo-500 dark:border-indigo-500 shadow-2xl shadow-indigo-500/10 scale-100 md:scale-105 z-10'
                                    : 'border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none'
                                }`}
                        >
                            {plan.popular && (
                                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                                    <span className="bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-sm">
                                        Most Popular
                                    </span>
                                </div>
                            )}

                            <div>
                                {plan.icon}
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{plan.name}</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 min-h-[40px]">{plan.description}</p>

                                <div className="flex items-baseline mb-8">
                                    <span className="text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">{plan.price}</span>
                                    <span className="text-slate-500 dark:text-slate-400 ml-1 font-medium">{plan.period}</span>
                                </div>
                            </div>

                            <div className="flex-1 space-y-4 mb-8">
                                {plan.features.map((feature, i) => (
                                    <div key={i} className="flex items-start">
                                        <Check className="h-5 w-5 text-indigo-500 shrink-0 mt-0.5" />
                                        <span className="ml-3 text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={`w-full py-4 px-6 rounded-xl font-bold text-base transition-colors ${plan.popular
                                        ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md'
                                        : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white'
                                    }`}
                            >
                                {plan.buttonText}
                            </motion.button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Pricing;
