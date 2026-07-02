import React from 'react';
import { Link } from 'react-router-dom';
import { useHyperMarket } from '../context/HyperMarketContext';

const HyperNavbar = () => {
  const { cart, searchQuery, setSearchQuery } = useHyperMarket();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/80 border-b border-slate-900 shadow-xl">
      <div className="max-w-[1500px] mx-auto px-6 py-4 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link to="/" className="text-2xl font-black tracking-tighter text-[#7000ff] flex items-center gap-2">
          <span className="bg-[#7000ff] text-white px-3 py-1 rounded-2xl shadow-lg shadow-[#7000ff]/30">Z</span> zumrad
        </Link>

        {/* Ultra-Modern Qidiruv */}
        <div className="flex-1 max-w-2xl relative">
          <input
            type="text"
            placeholder="Eng saralangan mahsulotlarni qidirish..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-5 pr-12 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 text-xs font-medium focus:outline-none focus:border-[#7000ff] focus:bg-slate-900/50 transition-all"
          />
          <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        {/* Profil va Savatcha */}
        <div className="flex items-center gap-6 text-xs font-semibold text-slate-200">
          <div className="flex flex-col items-center cursor-pointer hover:text-[#7000ff] transition-all">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            <span className="mt-1 text-[10px]">Profil</span>
          </div>
          <Link to="/cart" className="flex flex-col items-center relative hover:text-[#7000ff] transition-all">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
            <span className="mt-1 text-[10px]">Savatcha</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-2.5 bg-[#7000ff] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-lg animate-pulse">{cartCount}</span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default HyperNavbar;