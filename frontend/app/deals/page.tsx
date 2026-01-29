"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MOCK_DEALS = [
  { id: '1', title: 'AWS Credits', category: 'Cloud', locked: true, value: '$5,000' },
  { id: '2', title: 'Notion Plus', category: 'Productivity', locked: false, value: '6 Months Free' },
];

export default function DealsPage() {
  const [filter, setFilter] = useState('');

  return (
    <div className="p-10 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h2 className="text-3xl font-bold">Available Benefits</h2>
          <p className="text-slate-400">Exclusive partnerships for our community.</p>
        </div>
        <input 
          type="text" 
          placeholder="Search tools..." 
          className="bg-slate-900 border border-slate-800 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <AnimatePresence>
          {MOCK_DEALS.map((deal) => (
            <motion.div
              layout
              key={deal.id}
              whileHover={{ scale: 1.02 }}
              className="p-6 rounded-2xl bg-slate-900 border border-slate-800 relative overflow-hidden"
            >
              {deal.locked && (
                <div className="absolute top-4 right-4 bg-amber-500/10 text-amber-500 px-2 py-1 rounded text-xs font-bold uppercase">
                  Locked
                </div>
              )}
              <span className="text-blue-400 text-sm font-semibold">{deal.category}</span>
              <h3 className="text-xl font-bold mt-2">{deal.title}</h3>
              <p className="text-2xl font-black mt-4 text-emerald-400">{deal.value}</p>
              
              <button className={`w-full mt-6 py-2 rounded-lg font-bold transition ${
                deal.locked ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-500'
              }`}>
                {deal.locked ? 'Verify to Unlock' : 'View Details'}
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}