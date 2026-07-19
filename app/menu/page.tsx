'use client';
import React, { useState } from 'react';
import { fullMenu, MenuItem } from '../../data/menu';
import { ShoppingBag, ChevronRight } from 'lucide-react';

export default function MenuPage() {
  const categories = [
    { id: 'pizzas', title: '🍕 Artisanal Pizzas' },
    { id: 'burgers-fries', title: '🍔 Burgers & Crispy Fries' },
    { id: 'momos-maggie', title: '🥟 Delicious Momos & Maggie' },
    { id: 'coffee-drinks', title: '☕ Aromatic Coffee & Cold Beverages' },
    { id: 'shakes-mojitos', title: '🥤 Premium Milkshakes & Refreshing Mojitos' },
  ] as const;

  // Track which category section is currently expanded/opened
  const [activeCategory, setActiveCategory] = useState<string | null>('pizzas');

  const toggleCategory = (categoryId: string) => {
    setActiveCategory(activeCategory === categoryId ? null : categoryId);
  };

  return (
    <div className="py-16 max-w-3xl mx-auto px-4 selection:bg-red-500 selection:text-white">
      {/* Header */}
      <div className="text-center mb-12">
        <span className="text-xs font-bold uppercase tracking-widest text-red-500 bg-red-500/10 px-4 py-1.5 rounded-full inline-block mb-3">
          MH 25 Official Menu
        </span>
        <h1 className="text-4xl md:text-5xl font-black text-zinc-100 uppercase tracking-tight">
          Our Full <span className="text-red-600">Menu</span>
        </h1>
        <p className="text-zinc-400 mt-2 max-w-md mx-auto text-xs md:text-sm">
          Tap any section to expand. Follow us on Instagram for a 5% discount on your bill! @HOTELMH25COFFEECAFE
        </p>
      </div>

      {/* Accordion List Container */}
      <div className="space-y-4">
        {categories.map((cat) => {
          const isOpen = activeCategory === cat.id;
          const items = fullMenu.filter((item) => item.category === cat.id);

          return (
            <div 
              key={cat.id} 
              className="border border-zinc-900 bg-zinc-900/10 rounded-2xl overflow-hidden transition-all duration-300"
            >
              {/* Accordion Header Button */}
              <button
                type="button"
                onClick={() => toggleCategory(cat.id)}
                className={`w-full flex items-center justify-between p-5 text-left transition-colors duration-200
                  ${isOpen ? 'bg-zinc-900/50 text-red-500' : 'text-zinc-200 hover:bg-zinc-900/30'}
                `}
              >
                <span className="font-extrabold text-sm md:text-base tracking-wide uppercase">
                  {cat.title} <span className="text-xs text-zinc-500 font-normal normal-case ml-2">({items.length} items)</span>
                </span>
                <ChevronRight 
                  size={18} 
                  className={`text-zinc-500 transition-transform duration-300 ${isOpen ? 'rotate-90 text-red-500' : ''}`} 
                />
              </button>

              {/* Collapsible Menu Items Panel */}
              <div 
                className={`transition-all duration-300 ease-in-out overflow-hidden
                  ${isOpen ? 'max-h-[2000px] border-t border-zinc-900/60' : 'max-h-0'}
                `}
              >
                <div className="p-4 space-y-3 bg-zinc-950/40">
                  {items.map((item: MenuItem) => (
                    <div 
                      key={item.id}
                      className="flex items-center justify-between p-3.5 bg-zinc-900/20 border border-zinc-900/60 rounded-xl hover:border-zinc-800 transition gap-4"
                    >
                      {/* Name Details */}
                      <div className="flex-grow min-w-0">
                        <h3 className="font-bold text-sm md:text-base text-zinc-200 truncate pr-2">
                          {item.name}
                        </h3>
                      </div>

                      {/* Price & Action Actions */}
                      <div className="flex items-center gap-4 flex-shrink-0">
                        <span className="text-red-500 font-black text-sm md:text-base whitespace-nowrap">
                          ₹{item.price}/-
                        </span>
                        
                        <a 
                          href={`https://wa.me/8280222222?text=Hey%20MH%2025!%20I%20want%20to%20order%20the%20${encodeURIComponent(item.name)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-zinc-900 hover:bg-red-600 border border-zinc-800 hover:border-red-600 text-zinc-300 hover:text-white p-2 md:py-2 md:px-3 rounded-xl flex items-center gap-1.5 transition-colors duration-200 text-xs font-bold uppercase tracking-wider"
                          title="Order via WhatsApp"
                        >
                          <ShoppingBag size={13} />
                          <span className="hidden md:inline">Order</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}