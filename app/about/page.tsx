'use client';
import React from 'react';

export default function AboutPage() {
  return (
    <div className="relative min-h-screen selection:bg-red-500 selection:text-white overflow-hidden">
      
      {/* 📹 Low-Opacity Full Screen Background Video */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-20"
        >
          <source src="/cafe-about.mp4" type="video/mp4" />
        </video>
        {/* Dark vignette blending shade overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-transparent to-zinc-950" />
      </div>

      {/* Main Content Layout Wrapper */}
      <div className="relative z-10 py-20 max-w-4xl mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-red-500 bg-red-500/10 px-4 py-1.5 rounded-full inline-block mb-4">
            Established 2017
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-zinc-100 uppercase tracking-tight">
            The Original <span className="text-red-600">Pioneer</span>
          </h1>
          <p className="text-zinc-400 mt-3 text-sm md:text-base max-w-xl mx-auto">
            The city's very first cafe destination, crafting premium experiences for nearly a decade.
          </p>
        </div>

        {/* Grid Story Sections */}
        <div className="space-y-8">
          <div className="bg-zinc-900/40 backdrop-blur-md border border-zinc-900 rounded-3xl p-6 md:p-8 transition-colors hover:border-zinc-800">
            <h2 className="text-lg font-extrabold text-zinc-100 uppercase tracking-wide mb-3 flex items-center gap-2">
              <span className="text-red-500">01.</span> A Cozy, Premium Escape
            </h2>
            <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
              From day one, our goal wasn't just to serve food—it was to build a home. We designed MH 25 to be a cozy, premium sanctuary where the ambiance is as rich as the flavors. Whether you're unwinding after a long day or catching up with close friends, every corner is crafted to offer an unforgettable premium escape.
            </p>
          </div>

          <div className="bg-zinc-900/40 backdrop-blur-md border border-zinc-900 rounded-3xl p-6 md:p-8 transition-colors hover:border-zinc-800">
            <h2 className="text-lg font-extrabold text-zinc-100 uppercase tracking-wide mb-3 flex items-center gap-2">
              <span className="text-red-500">02.</span> Uncompromising Freshness
            </h2>
            <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
              We don't believe in shortcuts or pre-packaged compromises. At MH 25, everything is built from scratch using premium, ultra-fresh ingredients sourced daily. From our perfectly seasoned signature crunch to our house-blended secret sauces, you taste the difference that absolute quality makes in every single bite.
            </p>
          </div>

          <div className="bg-zinc-900/40 backdrop-blur-md border border-zinc-900 rounded-3xl p-6 md:p-8 transition-colors hover:border-zinc-800">
            <h2 className="text-lg font-extrabold text-zinc-100 uppercase tracking-wide mb-3 flex items-center gap-2">
              <span className="text-red-500">03.</span> Icons Perfected
            </h2>
            <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
              We don't try to make everything—we just make the absolute best. We took the city's favorite street comfort classics, stripped away the ordinary, and perfected them. Our signature menu stands out because every recipe has been refined, tested, and elevated to standard-setting excellence since 2017.
            </p>
          </div>
        </div>

        {/* Bottom Call to Action */}
        <div className="text-center mt-16 border-t border-zinc-900 pt-10">
          <p className="text-zinc-500 font-medium text-xs italic mb-2">
            "Serving the finest flavors, setting the highest standards."
          </p>
          <p className="text-zinc-300 text-xs font-bold tracking-wider uppercase">
            Come Experience the Legend Firsthand.
          </p>
        </div>
      </div>
    </div>
  );
}