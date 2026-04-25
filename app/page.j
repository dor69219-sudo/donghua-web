import React from 'react';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0f1e] text-white font-sans">
      {/* NAVBAR */}
      <nav className="p-5 flex justify-between items-center fixed top-0 w-full z-50 bg-gradient-to-b from-[#0a0f1e] to-transparent">
        <h1 className="text-2xl font-black tracking-tighter text-[#ff3e7f]">DONGHUAKU</h1>
        <div className="flex items-center gap-4">
          <button className="text-sm font-semibold hover:text-[#ff3e7f] transition">Cari</button>
          <button className="bg-[#ff3e7f] px-5 py-1.5 rounded-full font-bold text-sm shadow-lg shadow-[#ff3e7f]/20">
            Login Google
          </button>
        </div>
      </nav>

      {/* HERO BANNER (Visual Cewek Donghua/Premium Feel) */}
      <div className="h-[75vh] relative flex items-end p-8 md:p-16 bg-[#161d31]">
        {/* Ceritanya ini background gambar cewek Donghua yang lu mau */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-60"
          style={{ backgroundImage: "url('https://images.quotesaver.com/wp-content/uploads/2023/06/Medusa-btth.jpg')" }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-[#0a0f1e]/40 to-transparent"></div>
        
        <div className="relative z-10 max-w-xl">
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-[#ff3e7f] text-white text-[10px] font-bold px-2 py-0.5 rounded">NEW EPISODE</span>
            <span className="text-yellow-400 text-xs font-bold">⭐⭐⭐⭐⭐ 5.0</span>
          </div>
          <h2 className="text-5xl font-black mb-3 leading-tight italic">MEDUSA: <span className="text-[#ff3e7f]">QUEEN</span></h2>
          <p className="text-gray-300 text-sm mb-6 leading-relaxed">
            Saksikan kecantikan dan kekuatan Sang Ratu Ular dalam kualitas 4K Ultra HD. 
            Hanya tersedia untuk member VIP DonghuaKu.
          </p>
          <div className="flex gap-3">
            <button className="bg-white text-black px-8 py-2.5 rounded-md font-bold hover:bg-gray-200 transition">Nonton</button>
            <button className="bg-gray-600/40 backdrop-blur-md text-white px-8 py-2.5 rounded-md font-bold border border-white/10">Info</button>
          </div>
        </div>
      </div>

      {/* DAFTAR DONGHUA (GRID) */}
      <div className="p-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold border-l-4 border-[#ff3e7f] pl-3">Populer di Kijang Kota</h3>
          <span className="text-[#ff3e7f] text-xs font-bold cursor-pointer">Lihat Semua</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Card 1 */}
          <div className="group cursor-pointer">
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden border border-white/5 bg-[#161d31]">
              <div className="absolute top-2 right-2 z-10 bg-yellow-500 text-black text-[9px] font-black px-2 py-0.5 rounded shadow-md">VIP</div>
              <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition"></div>
              <div className="h-full w-full bg-gray-800 flex items-center justify-center">Cover</div>
            </div>
            <p className="mt-2 font-bold text-sm truncate group-hover:text-[#ff3e7f]">Battle Through the Heavens</p>
            <p className="text-[10px] text-gray-500 italic">Magic, Action, Romance</p>
          </div>

          {/* Card 2 */}
          <div className="group cursor-pointer">
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden border border-white/5 bg-[#161d31]">
              <div className="absolute top-2 right-2 z-10 bg-yellow-500 text-black text-[9px] font-black px-2 py-0.5 rounded shadow-md">VIP</div>
              <div className="h-full w-full bg-gray-800 flex items-center justify-center">Cover</div>
            </div>
            <p className="mt-2 font-bold text-sm truncate group-hover:text-[#ff3e7f]">Perfect World</p>
            <p className="text-[10px] text-gray-500 italic">Adventure, Martial Arts</p>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="p-10 border-t border-white/5 text-center">
        <p className="text-gray-600 text-[10px]">© 2026 DonghuaKu - Made with ❤️ for Kijang Kota</p>
      </footer>
    </main>
  );
}
