import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight, Lock, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Demo = () => {
    const navigate = useNavigate();
    const [currentImage, setCurrentImage] = useState(0);

    const demoImages = [
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=2076&auto=format&fit=crop"
    ];

    const nextImage = () => setCurrentImage((prev) => (prev + 1) % demoImages.length);
    const prevImage = () => setCurrentImage((prev) => (prev - 1 + demoImages.length) % demoImages.length);

    return (
        <div className="pt-24 pb-32 min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">

            {/* Top Navigation Bar */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 flex justify-between items-center">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors font-medium"
                >
                    <ArrowLeft size={18} /> Back
                </button>
                <div className="flex items-center gap-2 px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-sm font-bold rounded-full">
                    <Lock size={14} /> Interactive Sandbox Mode
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header Sequence */}
                <div className="text-center mb-12">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4 tracking-tight"
                    >
                        Experience the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">Speed of SaaSFin</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                        className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
                    >
                        Watch how our deterministic engine compiles 60 months of highly-accurate financial data in under 2 seconds.
                    </motion.p>
                </div>

                {/* Image Gallery Container */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    className="relative w-full aspect-video bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800 flex items-center justify-center group"
                >
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-900 to-transparent z-10 pointer-events-none"></div>

                    {demoImages.map((src, idx) => (
                        <img
                            key={idx}
                            src={src}
                            alt={`Report Demo ${idx + 1}`}
                            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${idx === currentImage ? 'opacity-90' : 'opacity-0'}`}
                        />
                    ))}

                    {/* Controls */}
                    <button
                        onClick={prevImage}
                        className="absolute left-6 z-20 w-12 h-12 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/10 hover:bg-black/60 transition-all opacity-0 group-hover:opacity-100"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <button
                        onClick={nextImage}
                        className="absolute right-6 z-20 w-12 h-12 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/10 hover:bg-black/60 transition-all opacity-0 group-hover:opacity-100"
                    >
                        <ChevronRight size={24} />
                    </button>

                    {/* Indicators */}
                    <div className="absolute bottom-6 z-20 flex gap-2">
                        {demoImages.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setCurrentImage(idx)}
                                className={`h-2 rounded-full transition-all ${idx === currentImage ? 'w-8 bg-blue-500' : 'w-2 bg-white/40 hover:bg-white/70'}`}
                            ></button>
                        ))}
                    </div>
                </motion.div>

                {/* Feature Callouts below the demo */}
                <div className="grid md:grid-cols-3 gap-6 mt-16">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                        <CheckCircle2 className="w-8 h-8 text-emerald-500 mb-4" />
                        <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Zero Latency</h4>
                        <p className="text-slate-600 dark:text-slate-400 text-sm">Because our math is deterministic and runs client-side, the charts update instantly when you slide the assumptions levers.</p>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                        <CheckCircle2 className="w-8 h-8 text-blue-500 mb-4" />
                        <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">100% Deterministic</h4>
                        <p className="text-slate-600 dark:text-slate-400 text-sm">We don't ask an AI to guess what 5% compound growth looks like in month 48. We calculate it with absolute mathematical certainty.</p>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/30 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                        <h4 className="text-lg font-bold text-white mb-2 relative z-10">Convinced yet?</h4>
                        <p className="text-slate-400 text-sm mb-6 relative z-10">Stop watching and start building your own model right now.</p>
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-colors relative z-10"
                        >
                            Launch App
                        </button>
                    </motion.div>
                </div>

            </div>
        </div>
    );
};

export default Demo;
