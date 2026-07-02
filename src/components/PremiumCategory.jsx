import React from 'react';

const CATEGORIES = [
  { id: 1, name: "Elektronika", img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=150&auto=format&fit=crop&q=80" },
  { id: 2, name: "Oziq-ovqat", img: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=150&auto=format&fit=crop&q=80" },
  { id: 3, name: "Kiyimlar", img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=150&auto=format&fit=crop&q=80" },
  { id: 4, name: "Go'zallik", img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=150&auto=format&fit=crop&q=80" }
];

const PremiumCategory = () => {
  return (
    <div className="w-full space-y-4">
      <h3 className="text-base font-extrabold text-slate-100 tracking-tight">Ommabop turkumlar</h3>
      <div className="flex gap-6 overflow-x-auto pb-1 scrollbar-none">
        {CATEGORIES.map((cat) => (
          <div key={cat.id} className="flex flex-col items-center gap-2.5 cursor-pointer group min-w-[85px]">
            <div className="w-16 h-16 rounded-full overflow-hidden bg-slate-900 border border-slate-800 flex items-center justify-center p-0.5 shadow-md">
              <img src={cat.img} alt={cat.name} className="w-full h-full object-cover rounded-full transform group-hover:scale-110 transition-transform duration-300" />
            </div>
            <span className="text-[11px] font-semibold text-slate-400 group-hover:text-[#7000ff] text-center transition-colors">{cat.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PremiumCategory;