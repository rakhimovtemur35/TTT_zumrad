import React from 'react';
import { useHyperMarket } from '../context/HyperMarketContext';

const CartPage = () => {
  const { cart, setCart, updateQuantity } = useHyperMarket();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="max-w-md mx-auto text-center py-24 space-y-4">
        <div className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-full flex items-center justify-center mx-auto text-slate-500">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
        </div>
        <h2 className="text-base font-bold text-slate-200">Savatingiz hozircha bo'sh</h2>
        <p className="text-slate-500 text-[11px]">Asosiy sahifadagi haftalik katta chegirmalardan boshlang.</p>
      </div>
    );
  }

  return (
    <div className="max-w-[1500px] mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 bg-slate-950 border border-slate-900 rounded-2xl p-6 space-y-4 shadow-sm">
        <h2 className="text-base font-extrabold text-slate-100">Savat ({cart.length} ta mahsulot)</h2>
        <hr className="border-slate-900" />
        
        {cart.map((item) => (
          <div key={item.id} className="flex flex-col sm:flex-row items-center justify-between gap-4 py-4 border-b border-slate-900 last:border-0">
            <div className="flex items-center gap-4">
              <img src={item.image} alt="" className="w-14 h-14 object-cover rounded-xl border border-slate-800" />
              <div>
                <h4 className="text-xs font-semibold text-slate-200 max-w-sm leading-tight">{item.name}</h4>
                <span className="text-[10px] text-slate-500 block mt-1">Yetkazib berish: Ertaga (Tekin)</span>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
              <div className="flex items-center border border-slate-800 rounded-lg bg-slate-900 p-0.5">
                <button onClick={() => updateQuantity(item.id, -1)} className="px-2 text-slate-500 font-bold text-xs">-</button>
                <span className="px-2 font-bold text-xs text-slate-200">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, 1)} className="px-2 text-slate-500 font-bold text-xs">+</button>
              </div>
              <div className="text-right">
                <span className="font-extrabold text-sm text-slate-100 block">{(item.price * item.quantity).toLocaleString()} so'm</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-950 border border-slate-900 rounded-2xl p-6 h-fit space-y-4 shadow-sm">
        <h3 className="text-xs font-extrabold text-slate-100 uppercase tracking-wider">Buyurtma xulosasi</h3>
        <div className="space-y-2 text-[11px] font-semibold text-slate-400">
          <div className="flex justify-between"><span>Yetkazish:</span><span className="text-emerald-500 font-bold">Kuryer orqali (Bepul)</span></div>
          <hr className="border-slate-900" />
          <div className="flex justify-between text-xs text-slate-100 font-black pt-1">
            <span>Jami summa:</span>
            <span className="text-base text-[#7000ff]">{total.toLocaleString()} so'm</span>
          </div>
        </div>
        <button className="w-full py-2.5 bg-[#7000ff] hover:bg-[#5b00d6] text-white font-bold rounded-xl text-xs transition-colors shadow-lg shadow-[#7000ff]/20">
          Xaridni rasmiylashtirish
        </button>
      </div>
    </div>
  );
};

export default CartPage;