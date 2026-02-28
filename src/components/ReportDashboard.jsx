import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, FileSpreadsheet, ArrowUpRight, TrendingUp } from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line
} from 'recharts';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';

const ReportDashboard = ({ formData, apiData }) => {
    const [activeTab, setActiveTab] = useState('Overview');
    const tabs = ['Overview', 'Monthly', 'Annual', 'Cashflow', 'Highlights'];

    const months = formData.forecastPeriod || 24;

    // High level metrics
    const totalRevenue = apiData.reduce((acc, curr) => acc + curr.revenue, 0);
    const totalProfit = apiData.reduce((acc, curr) => acc + curr.netIncome, 0);

    // ROI Calculation
    const totalInvested = Number(formData.fixedAssets) + Number(formData.fundRaise);
    const roi = totalInvested > 0 ? ((totalProfit / totalInvested) * 100).toFixed(2) : 0;

    const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: formData.currency || 'USD', maximumFractionDigits: 0 }).format(val);

    // Annual Data Compilation
    const annualData = [];
    const years = Math.ceil(months / 12);
    for (let i = 0; i < years; i++) {
        const yearSlice = apiData.slice(i * 12, (i + 1) * 12);
        if (yearSlice.length === 0) break;

        const yRev = yearSlice.reduce((sum, m) => sum + m.revenue, 0);
        const yGP = yearSlice.reduce((sum, m) => sum + m.grossProfit, 0);
        const yDep = yearSlice.reduce((sum, m) => sum + m.depreciation, 0);
        const yNet = yearSlice.reduce((sum, m) => sum + m.netIncome, 0);
        const endCash = yearSlice[yearSlice.length - 1].cash;
        const endCumRev = yearSlice[yearSlice.length - 1].cumRevenue;

        annualData.push({
            year: `Year ${i + 1}`,
            revenue: yRev,
            grossProfit: yGP,
            depreciation: yDep,
            netIncome: yNet,
            margin: Number(((yNet / yRev) * 100).toFixed(2)),
            cash: endCash,
            cumRevenue: endCumRev
        });
    }

    // Highlights Compilation
    const bestRevenueMonth = [...apiData].sort((a, b) => b.revenue - a.revenue)[0];
    const bestProfitMonth = [...apiData].sort((a, b) => b.netIncome - a.netIncome)[0];

    const exportToPDF = () => {
        const doc = new jsPDF();

        doc.setFontSize(20);
        doc.text(`${formData.businessName || 'Your Company'} - Financial Projection`, 14, 22);

        doc.setFontSize(11);
        doc.setTextColor(100);
        doc.text(`${formData.industry} \xB7 ${months} Month Forecast \xB7 Currency: ${formData.currency || 'USD'}`, 14, 30);

        // High level overview
        doc.setFontSize(14);
        doc.setTextColor(0);
        doc.text('Performance Summary', 14, 45);

        autoTable(doc, {
            startY: 50,
            head: [['Total Revenue', 'Total Net Profit', 'ROI', 'Break-Even']],
            body: [[formatCurrency(totalRevenue), formatCurrency(totalProfit), `${roi}%`, 'Month 1']],
            theme: 'grid',
            headStyles: { fillColor: [41, 128, 185] }
        });

        // Annual Data Table
        const finalY = doc.lastAutoTable ? doc.lastAutoTable.finalY : 70;
        doc.text('Annual Rollup', 14, finalY + 15);
        autoTable(doc, {
            startY: finalY + 20,
            head: [['Year', 'Revenue', 'Gross Profit', 'Depreciation', 'Net Income', 'Margin', 'Ending Cash']],
            body: annualData.map(row => [
                row.year, formatCurrency(row.revenue), formatCurrency(row.grossProfit),
                `(${formatCurrency(row.depreciation)})`, formatCurrency(row.netIncome),
                `${row.margin}%`, formatCurrency(row.cash)
            ]),
            theme: 'striped',
            headStyles: { fillColor: [52, 73, 94] }
        });

        doc.save(`${(formData.businessName || 'company').replace(/\s+/g, '_')}_Projections.pdf`);
    };

    const exportToExcel = () => {
        const wb = XLSX.utils.book_new();

        // Sheet 1: Monthly
        const monthlySheetData = apiData.map(row => ({
            Month: row.month,
            Revenue: row.revenue,
            'Gross Profit': row.grossProfit,
            Depreciation: -row.depreciation,
            'Net Income': row.netIncome,
            'Margin %': row.margin,
            'Cash Balance': row.cash
        }));
        const wsMonthly = XLSX.utils.json_to_sheet(monthlySheetData);
        XLSX.utils.book_append_sheet(wb, wsMonthly, "Monthly Projection");

        // Sheet 2: Annual
        const annualSheetData = annualData.map(row => ({
            Year: row.year,
            Revenue: row.revenue,
            'Gross Profit': row.grossProfit,
            Depreciation: -row.depreciation,
            'Net Income': row.netIncome,
            'Margin %': row.margin,
            'Ending Cash': row.cash
        }));
        const wsAnnual = XLSX.utils.json_to_sheet(annualSheetData);
        XLSX.utils.book_append_sheet(wb, wsAnnual, "Annual Rollup");

        // Save
        XLSX.writeFile(wb, `${(formData.businessName || 'company').replace(/\s+/g, '_')}_Financials.xlsx`);
    };

    return (
        <div className="pt-24 pb-32 min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header Section */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center shadow-lg relative overflow-hidden mb-8">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>

                    <div className="z-10 relative">
                        <h1 className="text-sm font-bold tracking-widest text-slate-400 uppercase mb-2">Financial Projection Report</h1>
                        <h2 className="text-3xl font-extrabold text-white mb-2">{formData.businessName || 'Your Company'}</h2>
                        <p className="text-slate-400 font-medium">{formData.industry} &middot; {months} Month Forecast</p>
                    </div>

                    <div className="z-10 flex gap-3 mt-6 md:mt-0 relative">
                        <button onClick={exportToExcel} className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-medium border border-slate-700 transition-colors">
                            <FileSpreadsheet size={18} /> Excel
                        </button>
                        <button onClick={exportToPDF} className="flex items-center gap-2 px-4 py-2 bg-white text-slate-900 hover:bg-slate-100 rounded-lg font-bold transition-colors shadow-sm">
                            <Download size={18} /> PDF Report
                        </button>
                    </div>
                </div>

                {/* Metrics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
                        <p className="text-sm font-bold tracking-wide text-slate-500 dark:text-slate-400 uppercase mb-2">Total Revenue</p>
                        <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">{formatCurrency(totalRevenue)}</h3>
                        <p className="text-sm text-slate-500">{months}-month period</p>
                    </div>

                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
                        <p className="text-sm font-bold tracking-wide text-slate-500 dark:text-slate-400 uppercase mb-2">Total Net Profit</p>
                        <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">{formatCurrency(totalProfit)}</h3>
                        <p className="text-sm text-green-600 dark:text-green-400 font-semibold flex items-center gap-1">
                            <ArrowUpRight size={16} /> {formData.profitMargin}% margin
                        </p>
                    </div>

                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
                        <p className="text-sm font-bold tracking-wide text-slate-500 dark:text-slate-400 uppercase mb-2">ROI</p>
                        <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">{roi}%</h3>
                        <p className="text-sm text-slate-500">On {formatCurrency(totalInvested)} invested</p>
                    </div>

                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
                        <p className="text-sm font-bold tracking-wide text-slate-500 dark:text-slate-400 uppercase mb-2">Break-Even</p>
                        <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">Month 1</h3>
                        <p className="text-sm text-slate-500">First positive cash month</p>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex overflow-x-auto space-x-2 bg-slate-200/50 dark:bg-slate-900 p-2 rounded-xl mb-8 border border-slate-200 dark:border-slate-800 text-sm font-medium hide-scrollbar">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-2.5 rounded-lg whitespace-nowrap transition-all flex-1 ${activeTab === tab
                                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
                                }`}
                        >
                            {tab === 'Highlights' ? <span className="flex items-center justify-center gap-2"><TrendingUp size={16} className="text-blue-500" />Highlights</span> : tab}
                        </button>
                    ))}
                </div>

                {/* Tab Content - Overview */}
                {activeTab === 'Overview' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                        {/* Chart 1 */}
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-8">Revenue vs Profit Trend</h3>
                            <div className="h-80 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={apiData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#0f172a" stopOpacity={0.1} />
                                                <stop offset="95%" stopColor="#0f172a" stopOpacity={0} />
                                            </linearGradient>
                                            <linearGradient id="colorRevDark" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#cbd5e1" stopOpacity={0.1} />
                                                <stop offset="95%" stopColor="#cbd5e1" stopOpacity={0} />
                                            </linearGradient>
                                            <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" strokeOpacity={0.5} />
                                        <XAxis
                                            dataKey="month"
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fill: '#94a3b8', fontSize: 12 }}
                                            dy={10}
                                            interval={Math.ceil(months / 6)}
                                        />
                                        <YAxis
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fill: '#94a3b8', fontSize: 12 }}
                                            tickFormatter={(value) => `$${value / 1000}k`}
                                        />
                                        <Tooltip
                                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                            formatter={(value) => formatCurrency(value)}
                                        />
                                        <Area type="monotone" dataKey="revenue" name="Revenue" stroke="currentColor" strokeWidth={2} fill="url(#colorRev)" className="text-slate-900 dark:text-slate-300" />
                                        <Area type="monotone" dataKey="profit" name="Net Income" stroke="#10b981" strokeWidth={2} fill="url(#colorProfit)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Chart 2 */}
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-8">Cash Position Over Time</h3>
                            <div className="h-80 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={apiData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" strokeOpacity={0.5} />
                                        <XAxis
                                            dataKey="month"
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fill: '#94a3b8', fontSize: 12 }}
                                            dy={10}
                                            interval={Math.ceil(months / 6)}
                                        />
                                        <YAxis
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fill: '#94a3b8', fontSize: 12 }}
                                            tickFormatter={(value) => `$${value / 1000}k`}
                                        />
                                        <Tooltip
                                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                            formatter={(value) => formatCurrency(value)}
                                        />
                                        <Line type="monotone" dataKey="cash" name="Cash Balance" stroke="#6366f1" strokeWidth={3} dot={false} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Tab Content - Monthly Table */}
                {activeTab === 'Monthly' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-slate-600 dark:text-slate-300">
                                <thead className="text-xs uppercase bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 font-bold tracking-wider">
                                    <tr>
                                        <th scope="col" className="px-6 py-4">Month</th>
                                        <th scope="col" className="px-6 py-4">Revenue</th>
                                        <th scope="col" className="px-6 py-4">Gross Profit</th>
                                        <th scope="col" className="px-6 py-4">Depreciation</th>
                                        <th scope="col" className="px-6 py-4">Net Income</th>
                                        <th scope="col" className="px-6 py-4">Margin</th>
                                        <th scope="col" className="px-6 py-4">Cum. Revenue</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {apiData.map((row, i) => (
                                        <tr key={i} className="border-b border-slate-100 dark:border-slate-800/60 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                                            <td className="px-6 py-4 font-medium text-slate-900 dark:text-white whitespace-nowrap">{row.month}</td>
                                            <td className="px-6 py-4">{formatCurrency(row.revenue)}</td>
                                            <td className="px-6 py-4">{formatCurrency(row.grossProfit)}</td>
                                            <td className="px-6 py-4 text-orange-500 dark:text-orange-400">({formatCurrency(row.depreciation)})</td>
                                            <td className="px-6 py-4 text-green-600 dark:text-green-400 font-bold">{formatCurrency(row.netIncome)}</td>
                                            <td className="px-6 py-4">{row.margin}%</td>
                                            <td className="px-6 py-4 text-slate-500">{formatCurrency(row.cumRevenue)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                )}

                {/* Tab Content - Annual Table */}
                {activeTab === 'Annual' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
                        <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                            <h3 className="text-lg font-bold text-slate-800 dark:text-white">Annual Rollup</h3>
                            <p className="text-sm text-slate-500">Aggregated view of performance by year</p>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-slate-600 dark:text-slate-300">
                                <thead className="text-xs uppercase bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 font-bold tracking-wider">
                                    <tr>
                                        <th scope="col" className="px-6 py-4">Year</th>
                                        <th scope="col" className="px-6 py-4">Total Revenue</th>
                                        <th scope="col" className="px-6 py-4">Total Gross Profit</th>
                                        <th scope="col" className="px-6 py-4">Annual Depr.</th>
                                        <th scope="col" className="px-6 py-4">Total Net Income</th>
                                        <th scope="col" className="px-6 py-4">Avg Margin</th>
                                        <th scope="col" className="px-6 py-4">Ending Cash</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {annualData.map((row, i) => (
                                        <tr key={i} className="border-b border-slate-100 dark:border-slate-800/60 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                                            <td className="px-6 py-5 font-bold text-slate-900 dark:text-white whitespace-nowrap">{row.year}</td>
                                            <td className="px-6 py-5 font-medium">{formatCurrency(row.revenue)}</td>
                                            <td className="px-6 py-5">{formatCurrency(row.grossProfit)}</td>
                                            <td className="px-6 py-5 text-orange-500 dark:text-orange-400">({formatCurrency(row.depreciation)})</td>
                                            <td className="px-6 py-5 text-green-600 dark:text-green-400 font-bold text-base">{formatCurrency(row.netIncome)}</td>
                                            <td className="px-6 py-5">{row.margin}%</td>
                                            <td className="px-6 py-5 text-blue-600 dark:text-blue-400 font-medium">{formatCurrency(row.cash)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                )}

                {/* Tab Content - Cashflow Table */}
                {activeTab === 'Cashflow' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
                        <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                            <h3 className="text-lg font-bold text-slate-800 dark:text-white">Cash Flow Statement</h3>
                            <p className="text-sm text-slate-500">Tracking liquidity month over month. Starts with ${formData.fundRaise} raised minus ${formData.fixedAssets} CapEx.</p>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-slate-600 dark:text-slate-300">
                                <thead className="text-xs uppercase bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 font-bold tracking-wider">
                                    <tr>
                                        <th scope="col" className="px-6 py-4">Period</th>
                                        <th scope="col" className="px-6 py-4 bg-emerald-50 dark:bg-emerald-900/10">Cash In (Net Income)</th>
                                        <th scope="col" className="px-6 py-4 bg-blue-50 dark:bg-blue-900/10">Ending Cash Balance</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {apiData.map((row, i) => (
                                        <tr key={i} className="border-b border-slate-100 dark:border-slate-800/60 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                                            <td className="px-6 py-4 font-medium text-slate-900 dark:text-white whitespace-nowrap">{row.month}</td>
                                            <td className="px-6 py-4 text-emerald-600 dark:text-emerald-400 font-medium">+{formatCurrency(row.netIncome)}</td>
                                            <td className="px-6 py-4 text-blue-600 dark:text-blue-400 font-bold">{formatCurrency(row.cash)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                )}

                {/* Tab Content - Highlights */}
                {activeTab === 'Highlights' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-8 text-white shadow-lg overflow-hidden relative">
                            <div className="absolute -right-10 -top-10 opacity-20">
                                <TrendingUp size={160} />
                            </div>
                            <h3 className="text-indigo-100 font-bold tracking-wider uppercase text-sm mb-2">Peak Revenue Month</h3>
                            <p className="text-4xl font-extrabold mb-1">{formatCurrency(bestRevenueMonth.revenue)}</p>
                            <p className="text-indigo-200 text-lg mb-6">Achieved in {bestRevenueMonth.month}</p>

                            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                                <p className="text-sm text-indigo-100 mb-1">Growth factor from Month 1</p>
                                <p className="text-2xl font-bold">{((bestRevenueMonth.revenue / apiData[0].revenue)).toFixed(1)}x Multiple</p>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-8 text-white shadow-lg overflow-hidden relative">
                            <div className="absolute -right-10 -top-10 opacity-20">
                                <ArrowUpRight size={160} />
                            </div>
                            <h3 className="text-emerald-100 font-bold tracking-wider uppercase text-sm mb-2">Peak Profit Month</h3>
                            <p className="text-4xl font-extrabold mb-1">{formatCurrency(bestProfitMonth.netIncome)}</p>
                            <p className="text-emerald-200 text-lg mb-6">Achieved in {bestProfitMonth.month}</p>

                            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                                <p className="text-sm text-emerald-100 mb-1">Maintaining target margin</p>
                                <p className="text-2xl font-bold">{bestProfitMonth.margin}% Net Profit</p>
                            </div>
                        </div>
                    </motion.div>
                )}

            </div>
        </div>
    );
};

export default ReportDashboard;
