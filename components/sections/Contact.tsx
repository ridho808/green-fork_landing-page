"use client";

import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Check,
  Instagram,
  Facebook,
  Twitter,
} from "lucide-react";
import { contactInfo } from "../../config/site";

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormData({
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      guests: "",
      message: "",
    });
  };

  return (
    <section id="contact" className="py-20 bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="text-center mb-16 animate-in show"
          style={{ "--delay": "100ms" } as React.CSSProperties}
        >
          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-4 font-serif"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Get in Touch
          </h2>
          <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
            Ready to experience the best plant-based cuisine? Reserve your table
            or contact us with any questions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div
            className="animate-in slide-right show"
            style={{ "--delay": "200ms" } as React.CSSProperties}
          >
            <div className="bg-neutral-800/50 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
              <h3 className="text-2xl font-bold text-white mb-6">
                Reserve Your Table
              </h3>

              {isSubmitted ? (
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-6 text-center">
                  <Check className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
                  <h4 className="text-lg font-semibold text-white mb-2">
                    Reservation Received!
                  </h4>
                  <p className="text-neutral-300">
                    We'll confirm your reservation shortly via email or phone.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-neutral-300 mb-1"
                      >
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-2 bg-neutral-900/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-neutral-100"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-neutral-300 mb-1"
                      >
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2 bg-neutral-900/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-neutral-100"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-neutral-300 mb-1"
                      >
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-2 bg-neutral-900/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-neutral-100"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="guests"
                        className="block text-sm font-medium text-neutral-300 mb-1"
                      >
                        Number of Guests *
                      </label>
                      <select
                        id="guests"
                        name="guests"
                        required
                        value={formData.guests}
                        onChange={handleChange}
                        className="w-full px-4 py-2 bg-neutral-900/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-neutral-100"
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
                      <label
                        htmlFor="date"
                        className="block text-sm font-medium text-neutral-300 mb-1"
                      >
                        Date *
                      </label>
                      <input
                        type="date"
                        id="date"
                        name="date"
                        required
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full px-4 py-2 bg-neutral-900/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-neutral-100"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="time"
                        className="block text-sm font-medium text-neutral-300 mb-1"
                      >
                        Preferred Time *
                      </label>
                      <select
                        id="time"
                        name="time"
                        required
                        value={formData.time}
                        onChange={handleChange}
                        className="w-full px-4 py-2 bg-neutral-900/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-neutral-100"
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
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-neutral-300 mb-1"
                    >
                      Special Requests
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Any dietary restrictions, special occasions, or requests..."
                      className="w-full px-4 py-2 bg-neutral-900/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-neutral-100"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-emerald-500 hover:bg-emerald-400 text-neutral-900 font-medium py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Make Reservation
                  </button>
                </form>
              )}
            </div>
          </div>

          <div
            className="space-y-8 animate-in slide-left show"
            style={{ "--delay": "300ms" } as React.CSSProperties}
          >
            <div className="bg-neutral-800/50 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
              <h3 className="text-2xl font-bold text-white mb-6">
                Restaurant Information
              </h3>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-emerald-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-white">Address</h4>
                    <p className="text-neutral-300 whitespace-pre-line">
                      {contactInfo.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Phone className="w-6 h-6 text-emerald-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-white">Phone</h4>
                    <p className="text-neutral-300">{contactInfo.phone}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Mail className="w-6 h-6 text-emerald-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-white">Email</h4>
                    <p className="text-neutral-300">{contactInfo.email}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Clock className="w-6 h-6 text-emerald-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-white">Opening Hours</h4>
                    <div className="text-neutral-300">
                      <p>{contactInfo.hours.weekdays}</p>
                      <p>{contactInfo.hours.weekends}</p>
                      <p className="text-sm mt-2 text-emerald-400">
                        {contactInfo.hours.happyHour}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-emerald-500/10 rounded-2xl p-6 border border-emerald-500/20">
              <h4 className="font-semibold text-white mb-3">Follow Us</h4>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="text-neutral-300 hover:text-emerald-400 transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="text-neutral-300 hover:text-emerald-400 transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="text-neutral-300 hover:text-emerald-400 transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
