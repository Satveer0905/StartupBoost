"use client";
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Lock, Unlock, ArrowRight, Filter } from 'lucide-react';
import Link from 'next/link';

const MOCK_DEALS = [
  { id: '1', title: 'AWS Credits', category: 'Cloud', locked: true, value: '$5,000', partner: 'Amazon' },
  { id: '2', title: 'Notion Plus', category: 'Productivity', locked: false, value: '6 Months Free', partner: 'Notion' },
  { id: '3', title: 'Segment', category: 'Analytics', locked: true, value: '$50k Credits', partner: 'Twilio' },
  { id: '4', title: 'Intercom', category: 'Marketing', locked: false, value: '90% Off', partner: 'Intercom' },
];

const CATEGORIES = ['All', 'Cloud', 'Productivity', 'Analytics', 'Marketing'];

export default function DealsPage() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('All');

  const filteredDeals = useMemo(() => {
    return MOCK_DEALS.filter(deal => {
      const matchesSearch = deal.title.toLowerCase().includes(search.toLowerCase());
      const matchesTab = activeTab === 'All' || deal.category === activeTab;
      return matchesSearch && matchesTab;
    });
  }, [search, activeTab]);

  return (
    <div className="p-6 md:p-12 max-w-7xl mx-auto min-h-screen">
      <header className="mb-12">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-black mb-4 tracking-tight"
        >
          Exclusive <span className="text-blue-500">Perks</span>
        </motion.h2>
        <p className="text-slate-400 text-lg">Power your startup with premium tools at community prices.</p>
      </header>

      <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center mb-10">
        <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all whitespace-nowrap border ${
                activeTab === cat 
                ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20' 
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        
        <div className="relative w-full md:w-72 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-blue-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Search tools..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900/50 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-sm"
          />
        </div>
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode='popLayout'>
          {filteredDeals.map((deal) => (
            <motion.div
              layout
              key={deal.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ y: -5 }}
              className="group p-6 rounded-3xl bg-slate-900 border border-slate-800 relative flex flex-col justify-between overflow-hidden transition-colors hover:border-slate-700"
            >
              {deal.locked && (
                <div className="absolute top-0 right-0 p-4">
                  <div className="bg-amber-500/10 text-amber-500 p-2 rounded-lg backdrop-blur-md">
                    <Lock className="w-4 h-4" />
                  </div>
                </div>
              )}
              
              <div>
                <span className="text-xs font-bold text-blue-500 uppercase tracking-widest">{deal.category}</span>
                <h3 className="text-2xl font-bold mt-1 text-white">{deal.title}</h3>
                <p className="text-slate-500 text-sm mt-1">{deal.partner}</p>
                <div className="mt-6 p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10 inline-block">
                  <p className="text-2xl font-black text-emerald-400 leading-none">{deal.value}</p>
                </div>
              </div>
              
              <Link href={`/deals/${deal.id}`} className="mt-8">
                <button className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                  deal.locked 
                  ? 'bg-slate-800 text-slate-400 hover:bg-slate-700' 
                  : 'bg-white text-black hover:bg-slate-200 shadow-xl'
                }`}>
                  {deal.locked ? 'Verify to Access' : 'Claim Deal'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}