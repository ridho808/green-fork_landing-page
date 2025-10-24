'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { X, ZoomIn } from 'lucide-react';
import { getGalleryImages, getGalleryCategories, getGalleryImagesByCategory } from '../../data/gallery';
import { useAnimation, useStaggeredAnimation } from '../../hooks/useAnimation';

export const Gallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState<any>(null);
  const sectionRef = useAnimation();

  const categories = getGalleryCategories();
  const filteredImages = selectedCategory === 'all' 
    ? getGalleryImages() 
    : getGalleryImagesByCategory(selectedCategory);
  
  const animationProps = useStaggeredAnimation(filteredImages.length, 200, 50);

  return (
    <section id="gallery" className="py-20 bg-neutral-900" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-in show" style={{'--delay': '100ms'} as React.CSSProperties}>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-serif" style={{fontFamily: "'Cormorant Garamond', serif"}}>
            Our Gallery
          </h2>
          <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
            Explore our complete menu featuring fresh, plant-based dishes crafted with seasonal ingredients and culinary expertise.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(category => (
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className="group relative bg-neutral-800/50 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-xl animate-in show hover:border-emerald-500/30 transition-all duration-300"
              {...animationProps[index]}
              onClick={() => setSelectedImage(image)}
            >
              {/* Badge */}
              {image.badge && (
                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/90 text-neutral-900 border border-emerald-400/30">
                    {image.badge}
                  </span>
                </div>
              )}
              
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={400}
                  height={300}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-semibold text-white group-hover:text-emerald-400 transition-colors">
                    {image.title}
                  </h3>
                  <span className="text-lg font-bold text-emerald-400">
                    {image.price}
                  </span>
                </div>
                
                <p className="text-neutral-300 text-sm mb-4 line-clamp-2">
                  {image.description}
                </p>
                
                {/* Ingredients */}
                {image.ingredients && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {image.ingredients.slice(0, 3).map((ingredient: string, idx: number) => (
                      <span
                        key={idx}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-neutral-900/50 text-neutral-400 border border-white/10"
                      >
                        {ingredient}
                      </span>
                    ))}
                    {image.ingredients.length > 3 && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-neutral-900/50 text-neutral-400 border border-white/10">
                        +{image.ingredients.length - 3} more
                      </span>
                    )}
                  </div>
                )}
                
                {/* Hover Action */}
                <div className="flex items-center justify-between">
                  <button className="inline-flex items-center gap-2 text-sm text-emerald-400 hover:text-emerald-300 transition-colors">
                    <ZoomIn className="w-4 h-4" />
                    View Details
                  </button>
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

        {selectedImage && (
          <div 
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div 
              className="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-emerald-400 transition-colors z-10"
                aria-label="Close details"
              >
                <X className="w-8 h-8" />
              </button>
              
              <div className="bg-neutral-900/95 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden">
                {/* Image Header */}
                <div className="relative h-64 md:h-80">
                  <Image
                    src={selectedImage.src}
                    alt={selectedImage.alt}
                    width={1200}
                    height={600}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  
                  {/* Badge on image */}
                  {selectedImage.badge && (
                    <div className="absolute top-6 left-6">
                      <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-emerald-500/90 text-neutral-900 border border-emerald-400/30">
                        {selectedImage.badge}
                      </span>
                    </div>
                  )}
                  
                  {/* Title and Price on image */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{fontFamily: "'Cormorant Garamond', serif"}}>
                      {selectedImage.title}
                    </h3>
                    <div className="flex items-center gap-4">
                      <span className="text-2xl font-bold text-emerald-400">
                        {selectedImage.price}
                      </span>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <div
                            key={i}
                            className={`w-2 h-2 rounded-full ${
                              i < 4 ? 'bg-emerald-400' : 'bg-neutral-600'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6 md:p-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-3">Description</h4>
                      <p className="text-neutral-300 leading-relaxed">
                        {selectedImage.description}
                      </p>
                    </div>
                    
                    {selectedImage.ingredients && (
                      <div>
                        <h4 className="text-lg font-semibold text-white mb-3">Ingredients</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedImage.ingredients.map((ingredient: string, idx: number) => (
                            <span
                              key={idx}
                              className="inline-flex items-center px-3 py-1.5 rounded-full text-sm bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                            >
                              {ingredient}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                    <p className="text-sm text-neutral-400">
                      All our dishes are made with fresh, locally-sourced ingredients
                    </p>
                    <button 
                      className="inline-flex items-center gap-2 rounded-lg bg-emerald-500/90 px-6 py-3 text-sm font-medium text-neutral-900 hover:bg-emerald-400 transition-colors"
                      onClick={() => {
                        setSelectedImage(null);
                        // Scroll to contact section or open reservation modal
                        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      Order Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-16 text-center">
          <div className="bg-emerald-500/10 rounded-2xl p-8 max-w-4xl mx-auto border border-emerald-500/20">
            <h3 className="text-2xl font-bold text-white mb-4">
              Menu Highlights
            </h3>
            <p className="text-neutral-300 mb-8 max-w-2xl mx-auto">
              From fresh appetizers to decadent desserts, our menu offers something for every palate. 
              All dishes are crafted with love and the finest plant-based ingredients.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="bg-neutral-800/50 p-6 rounded-xl border border-white/10">
                <div className="text-3xl font-bold text-emerald-400 mb-2">3</div>
                <div className="text-sm text-neutral-400">Appetizers</div>
              </div>
              <div className="bg-neutral-800/50 p-6 rounded-xl border border-white/10">
                <div className="text-3xl font-bold text-emerald-400 mb-2">5</div>
                <div className="text-sm text-neutral-400">Main Courses</div>
              </div>
              <div className="bg-neutral-800/50 p-6 rounded-xl border border-white/10">
                <div className="text-3xl font-bold text-emerald-400 mb-2">4</div>
                <div className="text-sm text-neutral-400">Beverages</div>
              </div>
              <div className="bg-neutral-800/50 p-6 rounded-xl border border-white/10">
                <div className="text-3xl font-bold text-emerald-400 mb-2">3</div>
                <div className="text-sm text-neutral-400">Desserts</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};