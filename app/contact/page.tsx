'use client';
import React, { useState } from 'react';
import { Calendar, Clock, Send, CheckCircle, Info } from 'lucide-react';

interface Table {
  id: string;
  name: string;
  seats: number;
  zone: 'Indoor Lounge' | 'Private Booth' | 'Outdoor Terrace';
  status: 'available' | 'reserved';
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    time: '',
  });

  const [tables, setTables] = useState<Table[]>([
    { id: 'T1', name: 'Table 1 (Circular)', seats: 2, zone: 'Indoor Lounge', status: 'available' },
    { id: 'T2', name: 'Table 2 (Standard)', seats: 4, zone: 'Indoor Lounge', status: 'available' },
    { id: 'T3', name: 'Table 3 (Standard)', seats: 4, zone: 'Indoor Lounge', status: 'available' },
    { id: 'T4', name: 'Table 4 (Standard)', seats: 4, zone: 'Indoor Lounge', status: 'reserved' },
    { id: 'T5', name: 'Table 5 (Standard)', seats: 4, zone: 'Indoor Lounge', status: 'available' },
    { id: 'S1', name: 'Premium Sofa 1', seats: 4, zone: 'Private Booth', status: 'available' },
    { id: 'S2', name: 'Premium Sofa 2', seats: 4, zone: 'Private Booth', status: 'available' },
    { id: 'S3', name: 'Premium Sofa 3', seats: 4, zone: 'Private Booth', status: 'reserved' },
    { id: 'VIP1', name: '🌹 VIP Mirror Table', seats: 2, zone: 'Outdoor Terrace', status: 'available' },
  ]);

  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);
  const selectedTableDetails = tables.find(t => t.id === selectedTableId);

  const handleTableSelection = (table: Table) => {
    if (table.status === 'reserved') return;
    setSelectedTableId(table.id === selectedTableId ? null : table.id);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTableId || !selectedTableDetails) {
      alert('Please select an available table layout from the floor map!');
      return;
    }
    const textMessage = `Hey MH 25! 🍽️ I want to book a table:\n\n👤 *Name:* ${formData.name}\n📅 *Date:* ${formData.date}\n⏰ *Time:* ${formData.time}\n🪑 *Table Selected:* ${selectedTableDetails.name}\n\nPlease confirm availability!`;
    window.open(`https://wa.me/8280222222?text=${encodeURIComponent(textMessage)}`, '_blank');
  };

  return (
    // 🛠️ Fixed background wrapper using direct inline CSS to bypass caching/layering visibility issues
    <div 
      className="relative min-h-screen selection:bg-red-500 selection:text-white bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "linear-gradient(to bottom, rgba(9, 9, 11, 0.92), rgba(9, 9, 11, 0.85)), url('/cafe-interior.jpg')" }}
    >
      {/* Main Content Container */}
      <div className="relative z-10 py-16 max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-red-500 bg-red-500/10 px-4 py-1.5 rounded-full inline-block mb-4">
            Interactive Seating Map
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-zinc-100 uppercase tracking-tight">
            Choose Your <span className="text-red-600">Seating</span>
          </h1>
          <p className="text-zinc-400 mt-2 max-w-md mx-auto text-sm">
            Click on an available table layout directly from our layout board to reserve your perfect vibe.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Seating Plan Map Box */}
          <div className="lg:col-span-2 bg-zinc-900/40 backdrop-blur-md border border-zinc-900 rounded-3xl p-6">
            <div className="flex flex-wrap justify-between items-center gap-4 border-b border-zinc-900 pb-4 mb-6 text-xs font-bold tracking-wide uppercase text-zinc-400">
              <h3>🏠 MH 25 Restaurant Floor Plan</h3>
              <div className="flex gap-4">
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-zinc-900 border border-zinc-800 inline-block"></span> Available</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-950/40 border border-red-900/30 inline-block"></span> Reserved</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-600 inline-block"></span> Selected</span>
              </div>
            </div>

            <div className="space-y-8">
              {([
                { id: 'Indoor Lounge', label: 'Standard Tables Zone' },
                { id: 'Private Booth', label: 'Premium Sofas Zone' },
                { id: 'Outdoor Terrace', label: 'VIP Flower & Mirror Zone' }
              ] as const).map((zone) => (
                <div key={zone.id} className="bg-zinc-950/50 p-5 rounded-2xl border border-zinc-900/60">
                  <h4 className="text-xs font-black uppercase text-zinc-500 tracking-widest mb-4">{zone.label}</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {tables.filter(t => t.zone === zone.id).map((table) => {
                      const isSelected = selectedTableId === table.id;
                      const isReserved = table.status === 'reserved';

                      return (
                        <button
                          key={table.id}
                          type="button"
                          onClick={() => handleTableSelection(table)}
                          disabled={isReserved}
                          className={`p-4 rounded-xl border transition-all duration-200 flex flex-col items-center justify-center gap-1 relative overflow-hidden group
                            ${isReserved ? 'bg-red-950/10 border-red-900/30 text-zinc-600 cursor-not-allowed opacity-50' : 
                              isSelected ? 'bg-red-600 border-red-600 text-white shadow-lg shadow-red-600/20 scale-[1.02]' : 
                              'bg-zinc-900/40 border-zinc-800 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-900'
                            }
                          `}
                        >
                          <span className={`text-xs font-bold ${isSelected ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-200'}`}>
                            {table.name}
                          </span>
                          <span className="text-[10px] font-mono tracking-tighter opacity-80">
                            {table.seats} Seater
                          </span>
                          {isReserved && (
                            <span className="absolute text-[9px] uppercase font-bold tracking-widest text-red-500 rotate-12 bg-zinc-950/90 px-2 py-0.5 border border-red-900/30">
                              Full
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form Side Box */}
          <div className="bg-zinc-900/50 backdrop-blur-md border border-zinc-900 rounded-3xl p-6 shadow-xl lg:col-span-1">
            <h3 className="font-black text-lg text-zinc-100 uppercase tracking-tight mb-4 flex items-center gap-2">
              Reservation Info
            </h3>

            <form onSubmit={handleBookingSubmit} className="space-y-5">
              <div>
                <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">Your Name</label>
                <input 
                  type="text" required placeholder="Enter full name"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-700 focus:outline-none focus:border-red-600 transition"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">Select Date</label>
                <input 
                  type="date" required
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-200 focus:outline-none focus:border-red-600 transition"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">Select Time</label>
                <input 
                  type="time" required
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-200 focus:outline-none focus:border-red-600 transition"
                  value={formData.time}
                  onChange={(e) => setFormData({...formData, time: e.target.value})}
                />
              </div>

              <div className="border border-zinc-900 bg-zinc-950/60 rounded-xl p-4 mt-2">
                {selectedTableDetails ? (
                  <div className="flex items-start gap-2.5 text-zinc-200">
                    <CheckCircle size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
                    <div className="text-xs leading-normal">
                      <p className="font-bold text-red-500 uppercase tracking-wide">Selected Spot Confirmed</p>
                      <p className="mt-0.5 font-medium text-zinc-300">
                        {selectedTableDetails.name} ({selectedTableDetails.seats} seats)
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-2.5 text-zinc-500">
                    <Info size={16} className="mt-0.5 flex-shrink-0" />
                    <p className="text-xs font-medium leading-normal">
                      Please click on any available block table in the map schema to link your seating space coordinates.
                    </p>
                  </div>
                )}
              </div>

              <button 
                type="submit"
                disabled={!selectedTableId}
                className={`w-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition tracking-wider uppercase shadow-lg shadow-red-600/10 mt-2
                  ${!selectedTableId ? 'opacity-40 cursor-not-allowed bg-zinc-800 text-zinc-500 hover:bg-zinc-800 shadow-none' : ''}
                `}
              >
                <Send size={13} />
                Book Table coordinates
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}