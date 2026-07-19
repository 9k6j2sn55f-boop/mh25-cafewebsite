'use client';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center px-4 text-center overflow-hidden bg-zinc-950">
      
      {/* 📹 Background Video Element */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0 opacity-40 pointer-events-none"
      >
        <source src="/mojito-pour.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* 🖤 Premium Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/40 via-zinc-950/70 to-zinc-950 z-10 pointer-events-none" />

      {/* Content Container */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl relative z-20"
      >
        <span className="text-xs font-bold uppercase tracking-widest text-red-500 bg-red-500/10 px-3 py-1 rounded-full">
          The City's First & Finest
        </span>
        <h1 className="text-4xl md:text-6xl font-black tracking-tight mt-4 mb-6 uppercase text-white">
          Craving Something <span className="text-red-600">Extraordinary?</span>
        </h1>
        <p className="text-zinc-300 text-lg md:text-xl mb-8 max-w-xl mx-auto font-medium">
          Experience exceptional flavors and unforgettable premium vibes at the destination that started it all since 2017.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a 
            href="https://wa.me/91YOURNUMBER?text=Hey%20MH%2025!%20I%20want%20to%20order%20home%20delivery." 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-red-600/20 transition transform hover:-translate-y-0.5 text-center"
          >
            Order Home Delivery
          </a>
          <a 
            href="/contact"
            className="w-full sm:w-auto bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 text-white font-bold px-8 py-4 rounded-xl transition text-center backdrop-blur-sm"
          >
            Book a Table Map
          </a>
        </div>
      </motion.div>
    </section>
  );
}