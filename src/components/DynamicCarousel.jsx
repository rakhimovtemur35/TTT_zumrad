import React, { useState, useEffect } from 'react';

const SLIDES = [
  {
    id: 1,
    title: "Maksimal Chegirmalar!",
    desc: "Oziq-ovqat guruhlariga 60% gacha keshbek va 1 kunda yetkazish",
    bg: "from-purple-900 via-indigo-950 to-slate-950",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: 2,
    title: "Yangi Elektronika Olami",
    desc: "Eng so'nggi gadjetlar boshlang'ich to'lovsiz muddatli to'lovga",
    bg: "from-emerald-900 via-teal-950 to-slate-950",
    image: "https://images.unsplash.com/photo-1468436139062-f60a71c5c892?w=800&auto=format&fit=crop&q=80"
  }
];

const DynamicCarousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setTimeout(() => setCurrent((current + 1) % SLIDES.length), 5000);
    return () => clearTimeout(id);
  }, [current]);

  return (
    <div className="relative w-full h-[320px] rounded-[24px] overflow-hidden shadow-2xl group border border-slate-900">
      <div className="w-full h-full flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${current * 100}%)` }}>
        {SLIDES.map((slide) => (
          <div key={slide.id} className={`w-full h-full flex-shrink-0 bg-gradient-to-r ${slide.bg} flex items-center justify-between px-16 relative`}>
            <div className="max-w-md text-white space-y-4 z-10">
              <span className="bg-[#7000ff] text-white text-[10px] font-bold px-3 py-1 rounded-full tracking-wider shadow-md">MEGA AKSIA</span>
              <h1 className="text-4xl font-black tracking-tight leading-none">{slide.title}</h1>
              <p className="text-xs text-white/70 font-medium leading-relaxed">{slide.desc}</p>
              <button className="px-5 py-2.5 bg-white text-slate-950 font-bold rounded-xl text-xs shadow-md hover:scale-105 transition-all">
                Xaridni boshlash
              </button>
            </div>
            <div className="w-1/2 h-full hidden md:flex items-center justify-center p-4 z-10">
              <img src={slide.image} alt="" className="w-full h-[85%] object-cover rounded-2xl shadow-2xl transform group-hover:scale-102 transition-transform duration-500" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DynamicCarousel;