"use client";
import React, { useState } from 'react';

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <main className="min-h-screen bg-[#0a0f1e] text-white font-sans selection:bg-[#ff3e7f]/30">
      {/* NAVBAR */}
      <nav className="p-5 flex justify-between items-center fixed top-0 w-full z-50 bg-[#0a0f1e]/80 backdrop-blur-md">
        <h1 className="text-2xl font-black tracking-tighter text-[#ff3e7f]">DONGHUAKU</h1>
        <button className="bg-[#ff3e7f] px-6 py-2 rounded-full font-bold text-xs shadow-lg shadow-[#ff3e7f]/40">
          LOGIN
        </button>
      </nav>

      {/* HERO SECTION */}
      <div className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Medusa */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 scale-105"
          style={{ 
            backgroundImage: "url('https://images.quotesaver.com/wp-content/uploads/2023/06/Medusa-btth.jpg')",
            filter: "brightness(0.4)" 
          }}
        ></div>
        
        <div className="relative z-10 text-center px-6">
          {!isPlaying ? (
            <div className="animate-fade-in">
              <span className="bg-[#ff3e7f] text-[10px] font-black px-3 py-1 rounded tracking-[0.2em] uppercase">Trending No. 1</span>
              <h2 className="text-6xl md:text-8xl font-black mt-4 mb-6 italic tracking-tighter uppercase">
                MEDUSA <span className="text-[#ff3e7f]">QUEEN</span>
              </h2>
              <p className="text-gray-300 max-w-xl mx-auto mb-8 text-sm md:text-base leading-relaxed">
                Kembalinya Sang Ratu Suku Ular di Benua Dou Qi. Saksikan aksi Medusa menghadapi musuh bebuyutannya dengan kekuatan legendaris.
              </p>
              <div className="flex justify-center gap-4">
                <button 
                  onClick={() => setIsPlaying(true)}
                  className="bg-white text-black px-10 py-4 rounded-sm font-black hover:bg-[#ff3e7f] hover:text-white transition-all transform hover:scale-105"
                >
                  NONTON SEKARANG
                </button>
                <button className="bg-white/10 backdrop-blur-md px-10 py-4 rounded-sm font-bold border border-white/20 hover:bg-white/20 transition">
                  + WISHLIST
                </button>
              </div>
            </div>
          ) : (
            /* VIDEO PLAYER (Muncul pas klik Nonton) */
            <div className="w-full max-w-4xl aspect-video bg-black rounded-xl border-2 border-[#ff3e7f]/50 shadow-2xl animate-zoom-in relative">
              <button 
                onClick={() => setIsPlaying(false)}
                className="absolute -top-10 right-0 text-white font-bold hover:text-[#ff3e7f]"
              >
                [ TAMPILKAN BANNER ]
              </button>
              <iframe 
                src="https://www.youtube.com/embed/H0N1C9Y7H6E?autoplay=1" 
                className="w-full h-full rounded-lg"
                allowFullScreen
                allow="autoplay"
              ></iframe>
            </div>
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-transparent to-transparent"></div>
      </div>

      {/* LIST KONTEN */}
      <section className="p-8 md:px-20 relative z-20 -mt-20">
        <h3 className="text-xl font-black mb-8 flex items-center gap-3 italic">
          <span className="w-10 h-1 bg-[#ff3e7f]"></span> DILANJUTKAN MENONTON
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {['Battle Through the Heavens', 'Soul Land', 'Perfect World', 'Solo Leveling'].map((title, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="aspect-[2/3] bg-[#1a2236] rounded-lg border border-white/5 overflow-hidden transition-all group-hover:border-[#ff3e7f] group-hover:scale-95 shadow-xl">
                 <div className="w-full h-full flex items-center justify-center p-4 text-center text-xs font-bold text-gray-500 uppercase italic">
                    {title}
                 </div>
              </div>
              <p className="mt-3 text-sm font-bold truncate">{title}</p>
              <p className="text-[10px] text-[#ff3e7f] font-black uppercase">Episode {100 + i}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="p-20 text-center text-gray-700 text-[10px] tracking-[0.5em] uppercase">
        © 2026 Kijang Kota Dev Studio
      </footer>
    </main>
  );
}
