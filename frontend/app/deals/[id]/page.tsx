"use client";
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function DealDetails() {
  const { id } = useParams();
  const router = useRouter();
  const [deal, setDeal] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDeal = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/deals/${id}`);
        const data = await res.json();
        setDeal(data);
      } catch (err) {
        console.error("Error fetching deal details");
      } finally {
        setLoading(false);
      }
    };
    fetchDeal();
  }, [id]);

  const handleClaim = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/auth/login');
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/claims', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ dealId: id })
      });

      const data = await res.json();

      if (res.ok) {
        alert("Success! Your claim is being processed.");
        router.push('/dashboard');
      } else {
        alert(data.message || "Claim failed");
      }
    } catch (err) {
      alert("An error occurred while claiming.");
    }
  };

  if (loading) return <div className="p-20 text-center animate-pulse text-slate-500">Loading Perk Details...</div>;
  if (!deal) return <div className="p-20 text-center">Deal not found.</div>;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }} 
      animate={{ opacity: 1, scale: 1 }} 
      className="max-w-4xl mx-auto p-10 min-h-screen"
    >
      <div className="bg-slate-900 border border-slate-800 p-8 md:p-12 rounded-[2.5rem] shadow-2xl">
        <motion.span 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-blue-400 font-bold uppercase tracking-widest text-xs bg-blue-400/10 px-3 py-1 rounded-full"
        >
          {deal.category}
        </motion.span>
        
        <h1 className="text-4xl md:text-6xl font-black mt-4 mb-6 tracking-tight">{deal.title}</h1>
        <p className="text-xl text-slate-400 mb-10 leading-relaxed">{deal.description}</p>
        
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
            <h3 className="font-bold text-slate-200 mb-2">Partner</h3>
            <p className="text-blue-400 font-medium">{deal.partnerName}</p>
          </div>
          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
            <h3 className="font-bold text-slate-200 mb-2">Benefit Value</h3>
            <p className="text-emerald-400 font-medium">{deal.benefitValue}</p>
          </div>
        </div>

        <div className="bg-slate-800/30 p-6 rounded-2xl border border-slate-700/50 mb-10">
          <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
            {deal.isLocked ? "🔒 Restricted Access" : "🔓 Open Access"}
          </h3>
          <p className="text-slate-400">
            {deal.isLocked 
              ? "This is a premium perk. Our team will verify your startup status after you claim." 
              : "This perk is available to all registered community members."}
          </p>
        </div>

        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleClaim}
          className="w-full py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold text-xl transition-all shadow-xl shadow-blue-600/20"
        >
          Claim This Perk
        </motion.button>
      </div>
    </motion.div>
  );
}