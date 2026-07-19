'use client';

import { bestSellers, MenuItem } from '../../data/menu';
import { ShoppingBag } from 'lucide-react';

export default function BestSellers() {
  return (
    <section className="py-24 px-4 max-w-6xl mx-auto border-t border-zinc-900">
      <div className="text-center mb-16">
        <span className="text-xs font-bold uppercase tracking-widest text-red-500 bg-red-500/10 px-4 py-1.5 rounded-full inline-block mb-3">
          Most Ordered
        </span>
        <h2 className="text-3xl md:text-4xl font-black tracking-tight uppercase">
          The <span className="text-red-600">Crowd</span> Favorites
        </h2>
        <p className="text-zinc-400 mt-2">The absolute best-selling flavors at MH 25 right now</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {bestSellers.map((item: MenuItem) => (
          <div 
            key={item.id} 
            className="group relative bg-zinc-900/40 border border-zinc-900 rounded-3xl p-5 overflow-hidden transition-all duration-300 hover:border-red-900/40 hover:-translate-y-1"
          >
            {/* 📸 Smooth Auto-Zoom Image Window Frame */}
            <div className="relative h-56 w-full rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800/60 mb-5 flex items-center justify-center text-zinc-600 font-bold uppercase tracking-wider text-xs">
              <span className="absolute z-0 text-center px-4">[ {item.name} ]</span>
              
              <img 
                src={item.image} 
                alt={item.name}
                className="w-full h-full object-cover relative z-10 transition-all duration-700 cubic-bezier(0.4, 0, 0.2, 1) group-hover:scale-110 group-hover:rotate-1"
              />
              
              {/* Premium overlay flash mask that reacts to actions automatically */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent opacity-60 z-20 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none" />
            </div>

            <div className="flex justify-between items-start mb-4">
              <h3 className="font-bold text-xl tracking-tight text-zinc-100 group-hover:text-red-500 transition-colors duration-200">
                {item.name}
              </h3>
              <span className="text-red-500 font-extrabold text-lg whitespace-nowrap">₹{item.price}/-</span>
            </div>
            
            <a 
              href={`https://wa.me/8280222222?text=Hey%20MH%2025!%20I%20want%20to%20order%20the%20${encodeURIComponent(item.name)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-zinc-900 hover:bg-red-600 border border-zinc-800 hover:border-red-600 text-zinc-200 hover:text-white font-bold text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-md"
            >
              <ShoppingBag size={16} />
              Order via WhatsApp
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}