"use client";
import { motion } from 'framer-motion';
import HeroVisual from '@/components/HeroVisual';


export default function LandingPage() {
  return (
    <main className="relative flex flex-col items-center justify-center pt-20 px-4">
      {/* Background Glow */}
      <div className="absolute top-0 -z-10 h-full w-full bg-[radial-gradient(circle_farthest-side_at_50%_100%,#1e293b,transparent)]" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-3xl"
      >
        <h1 className="text-6xl font-extrabold tracking-tight mb-6">
          Fuel Your Startup with <br />
          <span className="text-blue-500">Premium SaaS Perks</span>
        </h1>
        <p className="text-slate-400 text-lg mb-8">
          Get exclusive access to cloud credits, marketing tools, and analytics 
          platforms. Scale faster without burning your seed round.
        </p>
        
        <div className="flex gap-4 justify-center">
          <button className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-slate-200 transition">
             <a href="/deals">Explore Deals</a> 
          </button>
          <button className="border border-slate-700 px-8 py-3 rounded-full font-bold hover:bg-slate-900 transition">
            Partner with Us
          </button>
        </div>
      </motion.div>

      {/* Placeholder for Three.js Canvas */}


<div className="flex flex-col lg:flex-row items-center justify-between w-full max-w-7xl">
  <div className="flex-1">
     {/* Your Title and CTA text here */}
  </div>
  
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.5, duration: 1 }}
    className="flex-1 w-full"
  >
    <HeroVisual />
  </motion.div>
</div>
    </main>
  );
}