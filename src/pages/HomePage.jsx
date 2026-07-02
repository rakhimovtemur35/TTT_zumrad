import React from 'react';
import { LARGE_PRODUCTS } from '../data/largeProducts';
import LiveProductCard from '../components/LiveProductCard';
import DynamicCarousel from '../components/DynamicCarousel';
import PremiumCategory from '../components/PremiumCategory';
import { useHyperMarket } from '../context/HyperMarketContext';

const HomePage = () => {
  const { searchQuery } = useHyperMarket();

  const filteredProducts = LARGE_PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-[1500px] mx-auto px-6 py-6 space-y-10">
      <DynamicCarousel />
      <PremiumCategory />
      
      <div className="space-y-6">
        <h2 className="text-lg font-black tracking-tight text-slate-100 uppercase border-l-2 border-[#7000ff] pl-3">Haftalik Mega Takliflar</h2>
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center text-slate-600 text-xs font-medium">Hech narsa topilmadi...</div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-4">
            {filteredProducts.map(product => (
              <LiveProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;