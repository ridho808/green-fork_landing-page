'use client';

import React, { useState } from 'react';
import { Menu, X, Phone, MapPin, Calendar } from 'lucide-react';
import { Button } from '../common/ui/Button';
import { ReservationModal } from '../forms/ReservationModal';
import { siteConfig } from '../../config/site';

export const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showReservationModal, setShowReservationModal] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 backdrop-blur-md animate-in show" style={{'--delay': '100ms'} as React.CSSProperties}>
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex bg-neutral-900/80 border-white/10 border rounded-2xl mt-4 pt-3 pr-4 pb-3 pl-4 shadow-sm backdrop-blur-2xl items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden inline-flex hover:bg-neutral-800 bg-neutral-800/60 border-white/10 border rounded-md pt-2 pr-2.5 pb-2 pl-2.5 items-center justify-center"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-5 w-5 text-neutral-200" /> : <Menu className="h-5 w-5 text-neutral-200" />}
            </button>
            <a href="#" className="inline-flex items-center gap-2">
              <span className="inline-block bg-emerald-500/90 w-8 h-8 bg-cover ring-emerald-400/40 ring-1 rounded-full image-hover" 
                style={{backgroundImage: "url('/images/hero/hero-dish-1200.jpg')"}}></span>
              <span className="text-xl tracking-tight font-serif text-white" style={{fontFamily: "'Cormorant Garamond', serif"}}>
                {siteConfig.name}
              </span>
            </a>
          </div>
          
          <nav className="hidden md:flex items-center gap-7 text-sm text-neutral-300">
            <a href="#menu" className="hover:text-white transition">Menu</a>
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#gallery" className="hover:text-white transition">Our Space</a>
            <a href="#contact" className="hover:text-white transition">Hours</a>
          </nav>
          
          <div className="flex items-center gap-2">
            <a
              href="tel:+11234567890"
              className="hidden sm:flex items-center gap-2 rounded-lg border border-white/10 bg-neutral-800/60 px-3 py-2 text-sm hover:bg-neutral-800"
            >
              <Phone className="h-4 w-4" />
              <span>Call</span>
            </a>
            <button 
              className="inline-flex gap-2 hover:bg-emerald-400 text-sm font-medium text-neutral-900 bg-emerald-500/90 rounded-lg pt-2.5 pr-3.5 pb-2.5 pl-3.5 gap-x-2 gap-y-2 items-center"
              onClick={() => setShowReservationModal(true)}
            >
              <Calendar className="h-4 w-4" />
              <span>Book a Table</span>
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-neutral-900/80 border-white/10 border rounded-2xl mt-3 pt-3 pr-4 pb-3 pl-4 backdrop-blur-md">
            <div className="flex flex-col gap-3 text-sm text-neutral-300">
              <a href="#menu" className="hover:text-white transition">Menu</a>
              <a href="#about" className="hover:text-white transition">About</a>
              <a href="#gallery" className="hover:text-white transition">Our Space</a>
              <a href="#contact" className="hover:text-white transition">Hours</a>
              <button 
                className="hover:text-white transition text-left"
                onClick={() => setShowReservationModal(true)}
              >
                Book a Table
              </button>
            </div>
          </div>
        )}
      </div>
      
      {/* Reservation Modal */}
      <ReservationModal 
        isOpen={showReservationModal} 
        onClose={() => setShowReservationModal(false)} 
      />
    </header>
  );
};