"use client";
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const [userData, setUserData] = useState<any>(null);
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchDashboard = async () => {
      const token = localStorage.getItem('token');
      
      if (!token) {
        router.push('/auth/login');
        return;
      }

      try {
        const res = await fetch('http://localhost:5000/api/claims/my-claims', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        
        if (res.status === 401) {
          localStorage.clear();
          router.push('/auth/login');
          return;
        }

        const data = await res.json();
        setClaims(data);
        setUserData(JSON.parse(localStorage.getItem('user') || '{}'));
      } catch (err) {
        console.error("Dashboard Load Error");
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, [router]);

  const handleLogout = () => {
    localStorage.clear();
    router.push('/auth/login');
  };

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="max-w-6xl mx-auto p-10 min-h-screen">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6"
      >
        <div className="flex items-center gap-6">
          <div className="h-20 w-20 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-2xl font-bold shadow-lg shadow-blue-500/20">
            {userData?.name?.charAt(0)}
          </div>
          <div>
            <h1 className="text-4xl font-bold tracking-tight">{userData?.name}</h1>
            <p className="text-slate-400">
              {userData?.email} • 
              <span className={userData?.isVerified ? "text-emerald-400 ml-1" : "text-amber-400 ml-1"}>
                {userData?.isVerified ? 'Verified Founder' : 'Basic Account'}
              </span>
            </p>
          </div>
        </div>
        <button 
          onClick={handleLogout}
          className="px-6 py-2 rounded-lg border border-slate-800 hover:bg-red-500/10 hover:border-red-500/50 hover:text-red-500 transition-all text-sm font-medium"
        >
          Sign Out
        </button>
      </motion.div>

      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold">Your Claimed Benefits</h2>
        <span className="bg-slate-900 px-3 py-1 rounded-full text-xs text-slate-400 border border-slate-800">
          {claims.length} Active Perks
        </span>
      </div>
      
      <div className="grid gap-4">
        {claims.length > 0 ? claims.map((claim: any) => (
          <motion.div 
            key={claim._id}
            whileHover={{ x: 8, backgroundColor: "rgba(30, 41, 59, 0.5)" }}
            className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 flex justify-between items-center transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-lg bg-slate-800 flex items-center justify-center font-bold text-blue-400">
                {claim.deal.title.charAt(0)}
              </div>
              <div>
                <h3 className="font-bold text-lg leading-tight">{claim.deal.title}</h3>
                <p className="text-slate-500 text-sm">{claim.deal.partnerName}</p>
              </div>
            </div>
            
            <div className="flex flex-col items-end gap-2">
               <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                claim.status === 'approved' 
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                  : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
              }`}>
                {claim.status}
              </span>
              <span className="text-[10px] text-slate-600 font-medium">
                Claimed {new Date(claim.createdAt).toLocaleDateString()}
              </span>
            </div>
          </motion.div>
        )) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 border-2 border-dashed border-slate-800 rounded-3xl text-slate-500"
          >
            <p className="mb-4">You haven't claimed any deals yet.</p>
            <a href="/deals" className="inline-block bg-white text-black px-6 py-2 rounded-full font-bold text-sm hover:bg-slate-200 transition">
              Browse All Perks
            </a>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="max-w-6xl mx-auto p-10 animate-pulse min-h-screen">
      <div className="flex gap-6 mb-12">
        <div className="h-20 w-20 bg-slate-800 rounded-full" />
        <div className="space-y-3 flex-1">
          <div className="h-8 w-1/3 bg-slate-800 rounded-lg" />
          <div className="h-4 w-1/2 bg-slate-800 rounded-lg" />
        </div>
      </div>
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-24 w-full bg-slate-900 border border-slate-800 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}