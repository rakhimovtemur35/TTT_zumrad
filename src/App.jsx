import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HyperMarketProvider, useHyperMarket } from './context/HyperMarketContext';
import HyperNavbar from './components/HyperNavbar';
import HomePage from './pages/HomePage';
import CartPage from './pages/CartPage';

const AppContent = () => {
  const { toast } = useHyperMarket();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-[#7000ff] selection:text-white">
      <HyperNavbar />
      <main className="pb-16 relative">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </main>

      {/* BOMBA ELEMET: Jonli Interaktiv Bildirishnoma */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-slate-800 text-white rounded-2xl p-4 shadow-2xl flex items-center gap-4 max-w-xs transition-all animate-bounce">
          <img src={toast.image} alt="" className="w-10 h-10 object-cover rounded-xl border border-slate-800" />
          <div>
            <h5 className="text-xs font-bold text-emerald-400">Savatga qo'shildi!</h5>
            <p className="text-[10px] text-slate-400 line-clamp-1">{toast.name}</p>
          </div>
        </div>
      )}
    </div>
  );
};

const App = () => {
  return (
    <HyperMarketProvider>
      <Router>
        <AppContent />
      </Router>
    </HyperMarketProvider>
  );
};

export default App;