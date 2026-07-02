import React from 'react';
import { useHyperMarket } from '../context/HyperMarketContext';

const LiveProductCard = ({ product }) => {
  const { addToCart } = useHyperMarket();

  return (
    <div className="bg-slate-950 rounded-2xl overflow-hidden border border-slate-900 hover:shadow-2xl hover:border-slate-800 transition-all duration-300 flex flex-col justify-between group relative">
      <div>
        <div className="w-full h-52 bg-slate-900 overflow-hidden relative">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          {product.badge && (
            <span className="absolute bottom-3 left-3 bg-[#7000ff] text-white text-[9px] font-bold px-2 py-0.5 rounded shadow-sm">
              {product.badge}
            </span>
          )}
        </div>

        <div className="p-4 space-y-1.5">
          <h3 className="text-xs font-normal text-slate-300 line-clamp-2 group-hover:text-[#7000ff] transition-colors h-8 leading-snug">
            {product.name}
          </h3>
          <div className="flex items-center gap-1 text-[10px] text-slate-500 font-medium">
            <svg className="w-3 h-3 text-amber-400 fill-amber-400" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
            <span className="text-slate-200 font-bold">{product.rating}</span>
            <span>({product.reviews} sharh)</span>
          </div>
          <div className="bg-slate-900 text-amber-400 text-[9px] font-bold px-2 py-0.5 rounded border border-slate-800 w-fit">
            {product.monthlyPayment}
          </div>
        </div>
      </div>

      <div className="p-4 pt-0 flex items-end justify-between">
        <div>
          <span className="text-[10px] text-slate-600 line-through block leading-none mb-0.5">{product.oldPrice.toLocaleString()} so'm</span>
          <span className="text-sm font-black text-slate-100">{product.price.toLocaleString()} so'm</span>
        </div>
        <button 
          onClick={() => addToCart(product)}
          className="p-2 bg-slate-900 border border-slate-800 hover:border-[#7000ff] text-slate-400 hover:text-[#7000ff] rounded-xl transition-all"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" /></svg>
        </button>
      </div>
    </div>
  );
};

export default LiveProductCard;