'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Download, Calendar, BookOpen } from 'lucide-react';
import { getMenuItems, getMenuCategories, type MenuCategory } from '../../data/menu';
import { formatPrice } from '../../utils/formatting';
import { useAnimation, useStaggeredAnimation } from '../../hooks/useAnimation';

export const Menu: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | 'all'>('all');
  const sectionRef = useAnimation();
  
  const categories = getMenuCategories();
  const filteredItems = getMenuItems(selectedCategory === 'all' ? undefined : selectedCategory);
  const animationProps = useStaggeredAnimation(filteredItems.length, 200, 100);

  return (
    <section id="menu" className="py-20 bg-neutral-900" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-in show" style={{'--delay': '100ms'} as React.CSSProperties}>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-serif" style={{fontFamily: "'Cormorant Garamond', serif"}}>
            Our Menu
          </h2>
          <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
            Discover our carefully crafted plant-based dishes, made with the freshest seasonal ingredients.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-6 py-2 rounded-full font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'bg-emerald-500 text-neutral-900'
                : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700 border border-white/10'
            }`}
          >
            All Items
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                selectedCategory === category.id
                  ? 'bg-emerald-500 text-neutral-900'
                  : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700 border border-white/10'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="group bg-neutral-800/50 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-xl hover:border-emerald-500/30 transition-all duration-300"
              {...animationProps[index]}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={400}
                  height={300}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Badge */}
                {(item as any).badge && (
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/90 text-neutral-900 border border-emerald-400/30">
                      {(item as any).badge}
                    </span>
                  </div>
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-semibold text-white group-hover:text-emerald-400 transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-lg font-bold text-emerald-400">
                    {formatPrice(item.price)}
                  </span>
                </div>
                
                <p className="text-neutral-300 text-sm mb-4 line-clamp-2">
                  {item.description}
                </p>
                
                {/* Dietary Info */}
                {item.dietary && item.dietary.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {item.dietary.slice(0, 2).map((diet, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-neutral-900/50 text-neutral-400 border border-white/10"
                      >
                        {diet}
                      </span>
                    ))}
                    {item.dietary.length > 2 && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-neutral-900/50 text-neutral-400 border border-white/10">
                        +{item.dietary.length - 2} more
                      </span>
                    )}
                  </div>
                )}
                
                {/* Meta Info */}
                <div className="flex items-center justify-between text-sm text-neutral-400">
                  <div className="flex items-center gap-4">
                    <span>{item.prepTime}</span>
                    {item.spicy && (
                      <span className="text-red-400">🌶️ Spicy</span>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-1 h-1 rounded-full ${
                          i < 4 ? 'bg-emerald-400' : 'bg-neutral-600'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Download Menu CTA */}
        <div className="mt-16 text-center">
          <div className="bg-emerald-500/10 rounded-2xl p-8 max-w-2xl mx-auto border border-emerald-500/20">
            <h3 className="text-2xl font-bold text-white mb-4">
              Take Our Menu With You
            </h3>
            <p className="text-neutral-300 mb-6">
              Download our complete menu with prices and dietary information for easy reference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center gap-2 rounded-lg bg-emerald-500/90 px-6 py-3 text-sm font-medium text-neutral-900 hover:bg-emerald-400 transition-colors">
                <Download className="w-4 h-4" />
                Download PDF Menu
              </button>
              <button className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-neutral-800/60 px-6 py-3 text-sm text-neutral-300 hover:bg-neutral-800 transition-colors">
                <Calendar className="w-4 h-4" />
                Make Reservation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};