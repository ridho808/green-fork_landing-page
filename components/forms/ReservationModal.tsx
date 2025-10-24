'use client';

import React, { useState } from 'react';
import { X, Calendar, Clock, Users, Check, Send } from 'lucide-react';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '',
        message: ''
      });
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] opacity-100 transition-opacity duration-300">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative mx-auto mt-16 w-[92%] max-w-2xl rounded-3xl border border-white/10 bg-neutral-900/95 backdrop-blur-xl p-6 transform scale-100 transition-transform duration-300">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h3 className="font-serif text-3xl tracking-tight text-white" style={{fontFamily: "'Cormorant Garamond', serif"}}>
              Make a Reservation
            </h3>
            <p className="mt-1 text-sm text-neutral-300">
              Reserve your table for an unforgettable dining experience
            </p>
          </div>
          <button 
            className="hover:bg-neutral-800 border-white/10 border rounded-lg pt-2 pr-2 pb-2 pl-2 transition-colors"
            onClick={onClose}
          >
            <X className="w-[20px] h-[20px] text-neutral-200" />
          </button>
        </div>

        {isSubmitted ? (
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-8 text-center">
            <Check className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
            <h4 className="text-xl font-semibold text-white mb-2">
              Reservation Confirmed!
            </h4>
            <p className="text-neutral-300 mb-4">
              We've received your reservation request and will send a confirmation shortly.
            </p>
            <p className="text-sm text-neutral-400">
              Check your email for details or call us if you have any questions.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-neutral-300 mb-1">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-neutral-800/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-neutral-100"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-neutral-300 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-neutral-800/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-neutral-100"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-neutral-300 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-neutral-800/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-neutral-100"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
              <div>
                <label htmlFor="guests" className="block text-sm font-medium text-neutral-300 mb-1">
                  Number of Guests *
                </label>
                <select
                  id="guests"
                  name="guests"
                  required
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-neutral-800/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-neutral-100"
                >
                  <option value="">Select guests</option>
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5">5 Guests</option>
                  <option value="6">6+ Guests</option>
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="date" className="block text-sm font-medium text-neutral-300 mb-1">
                  Date *
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-neutral-800/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-neutral-100"
                />
              </div>
              <div>
                <label htmlFor="time" className="block text-sm font-medium text-neutral-300 mb-1">
                  Preferred Time *
                </label>
                <select
                  id="time"
                  name="time"
                  required
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-neutral-800/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-neutral-100"
                >
                  <option value="">Select time</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="11:30">11:30 AM</option>
                  <option value="12:00">12:00 PM</option>
                  <option value="12:30">12:30 PM</option>
                  <option value="13:00">1:00 PM</option>
                  <option value="13:30">1:30 PM</option>
                  <option value="14:00">2:00 PM</option>
                  <option value="17:00">5:00 PM</option>
                  <option value="17:30">5:30 PM</option>
                  <option value="18:00">6:00 PM</option>
                  <option value="18:30">6:30 PM</option>
                  <option value="19:00">7:00 PM</option>
                  <option value="19:30">7:30 PM</option>
                  <option value="20:00">8:00 PM</option>
                  <option value="20:30">8:30 PM</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-neutral-300 mb-1">
                Special Requests
              </label>
              <textarea
                id="message"
                name="message"
                rows={3}
                value={formData.message}
                onChange={handleChange}
                placeholder="Any dietary restrictions, special occasions, or requests..."
                className="w-full px-4 py-2 bg-neutral-800/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-neutral-100"
              />
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <p className="text-xs text-neutral-400">
                We'll confirm your reservation within 24 hours
              </p>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500/90 px-6 py-2.5 text-sm font-medium text-neutral-900 hover:bg-emerald-400 transition-colors"
              >
                <Send className="h-4 w-4" />
                Confirm Reservation
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};