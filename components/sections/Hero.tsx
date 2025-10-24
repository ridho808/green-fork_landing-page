"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Star,
  Clock,
  Calendar,
  BookOpen,
  MapPin,
  Instagram,
  Facebook,
  Share2,
  X,
} from "lucide-react";
import { Button } from "../common/ui/Button";
import { ReservationModal } from "../forms/ReservationModal";
import { siteConfig } from "../../config/site";

export const Hero: React.FC = () => {
  const [showMenuPopover, setShowMenuPopover] = useState(false);
  const [showReservationModal, setShowReservationModal] = useState(false);

  return (
    <>
      {/* Parallax Background */}
      <div
        className="parallax-bg top-0 w-full -z-10 bg-cover bg-center brightness-50 blur-sm absolute h-3/4 image-hover-subtle"
        style={{
          backgroundImage: "url('/images/hero/hero-bg-3840.jpg')",
          transform: "translateY(0px)",
        }}
      />

      <section id="home" className="relative pt-28">
        <div className="max-w-7xl mr-auto ml-auto pr-4 pl-4">
          <div className="grid grid-cols-12 gap-4 md:gap-6">
            {/* Left: Feature */}
            <div
              className="col-span-12 lg:col-span-8 animate-in slide-right show"
              style={{ "--delay": "200ms" } as React.CSSProperties}
            >
              <div className="relative overflow-hidden rounded-3xl border border-white/10 hero-container">
                <div
                  className="absolute inset-0 bg-cover bg-center image-hover-subtle"
                  style={{
                    backgroundImage: "url('/images/hero/hero-bg-3840.jpg')",
                  }}
                />
                <div className="relative z-10 bg-neutral-950/90">
                  <div className="flex min-h-[70vh] md:min-h-[78vh] lg:min-h-[82vh] relative items-center">
                    {/* Black gradient overlay for better text contrast */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent z-5" />

                    {/* Bowl image */}
                    <div
                      className="pointer-events-none absolute inset-0 flex items-center justify-center animate-in fade-scale show"
                      style={{ "--delay": "800ms" } as React.CSSProperties}
                    >
                      <Image
                        src="/images/hero/hero-dish-1200.jpg"
                        alt="Signature dish"
                        width={400}
                        height={400}
                        className="hero-image md:max-w-2xl shadow-black/50 aspect-square w-3/4 max-w-xl object-cover ring-white/20 ring-1 rounded-full shadow-2xl"
                      />
                    </div>

                    {/* Copy */}
                    <div className="z-10 md:p-10 pt-6 pr-6 pb-6 pl-6 relative">
                      <div className="max-w-xl animate-stagger">
                        <p
                          className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-neutral-900/60 px-3 py-1 text-xs text-neutral-300 animate-in show"
                          style={{ "--delay": "400ms" } as React.CSSProperties}
                        >
                          <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
                          Tonight: Chef's Special seats available
                        </p>
                        <h1
                          className="font-serif tracking-tight text-5xl md:text-6xl lg:text-7xl leading-[0.95] animate-in show text-white"
                          style={
                            {
                              fontFamily: "'Cormorant Garamond', serif",
                              "--delay": "500ms",
                            } as React.CSSProperties
                          }
                        >
                          Plant-Based
                          <span className="block text-emerald-400">
                            Excellence
                          </span>
                        </h1>
                        <p
                          className="animate-in show text-neutral-300 mix-blend-lighten max-w-md mt-4 saturate-100 brightness-100"
                          style={{ "--delay": "600ms" } as React.CSSProperties}
                        >
                          Seasonal ingredients, precise technique, and a touch
                          of creativity. Experience contemporary plant-based
                          dining in the heart of the city.
                        </p>
                        <div
                          className="mt-6 flex flex-wrap items-center gap-3 animate-in show"
                          style={{ "--delay": "700ms" } as React.CSSProperties}
                        >
                          <button
                            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/90 px-4 py-2.5 text-sm font-medium text-neutral-900 hover:bg-emerald-400"
                            onClick={() => setShowReservationModal(true)}
                          >
                            <Calendar className="h-4 w-4" />
                            Reserve now
                          </button>
                          <button
                            className="inline-flex hover:bg-neutral-800 text-sm bg-neutral-900/60 border-white/10 border rounded-xl pt-2.5 pr-4 pb-2.5 pl-4 gap-x-2 gap-y-2 items-center"
                            onClick={() => setShowMenuPopover(true)}
                          >
                            <BookOpen className="h-4 w-4" />
                            View menu
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Hero bottom mini controls */}
                    <div
                      className="relative z-10 flex items-center justify-between border-t bg-background/10 backdrop-blur-xs rounded-l-xl border-white/10 px-6 md:px-10 py-4 text-xs text-neutral-300 animate-in show"
                      style={{ "--delay": "900ms" } as React.CSSProperties}
                    >
                      <div className="flex items-center gap-4">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" />
                          123 Garden Street
                        </span>
                        <span className="hidden sm:inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5" />
                          Open today 11:00–22:00
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          aria-label="Instagram"
                          className="rounded-full border border-white/10 p-1.5 hover:bg-neutral-800"
                        >
                          <Instagram className="h-4 w-4" />
                        </button>
                        <button
                          aria-label="Facebook"
                          className="rounded-full border border-white/10 p-1.5 hover:bg-neutral-800"
                        >
                          <Facebook className="h-4 w-4" />
                        </button>
                        <button
                          aria-label="Share"
                          className="rounded-full border border-white/10 p-1.5 hover:bg-neutral-800"
                        >
                          <Share2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Action Rail */}
            <aside
              className="col-span-12 lg:col-span-4 flex flex-col lg:flex-col gap-4 md:gap-6 overflow-x-auto lg:overflow-visible animate-in slide-left animate-stagger show pb-1"
              style={{ "--delay": "300ms" } as React.CSSProperties}
            >
              {/* Card 1 */}
              <a
                href="#menu"
                className="group relative flex-1 min-w-[260px] lg:min-w-0 h-64 md:h-72 overflow-hidden rounded-3xl border border-white/10 animate-in show"
                style={{ "--delay": "400ms" } as React.CSSProperties}
              >
                <Image
                  src="/images/dishes/mains/mushroom-wellington-800.jpg"
                  alt="Plated dish with greens"
                  fill
                  className="absolute inset-0 h-full w-full object-cover image-hover transition-all duration-300 group-hover:blur-sm"
                />
                <div className="bg-gradient-to-b from-black/10 via-black/40 to-black/70 absolute top-0 right-0 bottom-0 left-0 image-hover-subtle transition-all duration-300 group-hover:blur-sm" />
                {/* Bottom-right pill */}
                <div className="z-10 flex absolute right-4 bottom-4 items-center">
                  <span
                    className="text-xl text-neutral-100 tracking-tight font-serif border-0 rounded-full pt-2.5 pr-5 pb-2.5 pl-5"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    MENU
                  </span>
                  <span className="-ml-2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-neutral-900/80 text-neutral-200 group-hover:translate-x-0.5 transition">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </div>
              </a>

              {/* Card 2 */}
              <button
                className="group flex-1 min-w-[260px] lg:min-w-0 md:h-72 overflow-hidden relative text-left h-64 border-white/10 border rounded-3xl top-0 right-0 bottom-0 left-0 animate-in show"
                style={{ "--delay": "500ms" } as React.CSSProperties}
                onClick={() => setShowReservationModal(true)}
              >
                <Image
                  src="/images/restaurant/interior-dining-1200.jpg"
                  alt="Guest seated at dinner"
                  fill
                  className="absolute inset-0 h-full w-full object-cover image-hover transition-all duration-300 group-hover:blur-sm"
                />
                <div className="bg-gradient-to-b from-black/10 via-black/40 to-black/70 absolute top-0 right-0 bottom-0 left-0 transition-all duration-300 group-hover:blur-sm" />
                {/* Bottom-right pill */}
                <div className="absolute bottom-4 right-4 z-10 flex items-center">
                  <span
                    className="text-xl text-neutral-100 tracking-tight font-serif border-0 rounded-full pt-2.5 pr-5 pb-2.5 pl-5"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    RESERVATION
                  </span>
                  <span className="-ml-2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-neutral-900/80 text-neutral-200 group-hover:scale-105 transition">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </div>
              </button>

              {/* Card 3 */}
              <a
                href="#gallery"
                className="group relative flex-1 min-w-[260px] lg:min-w-0 h-64 md:h-72 overflow-hidden rounded-3xl border border-white/10 animate-in show"
                style={{ "--delay": "600ms" } as React.CSSProperties}
              >
                <Image
                  src="/images/restaurant/interior-kitchen-1200.jpg"
                  alt="Warm modern restaurant interior"
                  fill
                  className="absolute inset-0 h-full w-full object-cover image-hover transition-all duration-300 group-hover:blur-sm"
                />
                <div className="absolute bg-gradient-to-b from-black/10 via-black/40 to-black/70 top-0 right-0 bottom-0 left-0 image-hover-subtle transition-all duration-300 group-hover:blur-sm" />
                {/* Bottom-right pill */}
                <div className="absolute bottom-4 right-4 z-10 flex items-center">
                  <span
                    className="text-xl text-neutral-100 tracking-tight font-serif border-0 rounded-full pt-2.5 pr-5 pb-2.5 pl-5"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    OUR SPACE
                  </span>
                  <span className="-ml-2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-neutral-900/80 text-neutral-200 group-hover:scale-105 transition">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </div>
              </a>
            </aside>
          </div>
        </div>
      </section>

      {/* Menu Popover Modal */}
      {showMenuPopover && (
        <div className="fixed inset-0 z-[70] opacity-100 transition-opacity duration-300">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowMenuPopover(false)}
          />
          <div className="relative mx-auto mt-16 w-[92%] max-w-4xl rounded-3xl border border-white/10 bg-neutral-900/95 backdrop-blur-xl p-6 transform scale-100 transition-transform duration-300">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3
                  className="font-serif text-3xl tracking-tight text-white"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Menu Highlights
                </h3>
                <p className="mt-1 text-sm text-neutral-300">
                  Fresh selections from today's market
                </p>
              </div>
              <button
                className="hover:bg-neutral-800 border-white/10 border rounded-lg pt-2 pr-2 pb-2 pl-2"
                onClick={() => setShowMenuPopover(false)}
              >
                <X className="w-[20px] h-[20px] text-neutral-200" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[60vh] overflow-y-auto">
              {/* Appetizers Section */}
              <div className="space-y-4">
                <h4
                  className="font-serif text-xl tracking-tight text-emerald-400"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Appetizers
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-start p-3 rounded-lg border border-white/10 bg-neutral-800/30">
                    <div>
                      <h5 className="font-medium text-neutral-100">
                        Avocado Toast
                      </h5>
                      <p className="text-xs text-neutral-400">
                        Fresh avocado on sourdough with cherry tomatoes
                      </p>
                    </div>
                    <span className="text-sm text-emerald-400">$12</span>
                  </div>
                  <div className="flex justify-between items-start p-3 rounded-lg border border-white/10 bg-neutral-800/30">
                    <div>
                      <h5 className="font-medium text-neutral-100">
                        Garden Salad
                      </h5>
                      <p className="text-xs text-neutral-400">
                        Mixed greens with seasonal vegetables
                      </p>
                    </div>
                    <span className="text-sm text-emerald-400">$10</span>
                  </div>
                </div>
              </div>

              {/* Main Courses Section */}
              <div className="space-y-4">
                <h4
                  className="font-serif text-xl tracking-tight text-emerald-400"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Main Courses
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-start p-3 rounded-lg border border-white/10 bg-neutral-800/30">
                    <div>
                      <h5 className="font-medium text-neutral-100">
                        Mushroom Wellington
                      </h5>
                      <p className="text-xs text-neutral-400">
                        Flaky pastry with mushrooms and lentils
                      </p>
                    </div>
                    <span className="text-sm text-emerald-400">$28</span>
                  </div>
                  <div className="flex justify-between items-start p-3 rounded-lg border border-white/10 bg-neutral-800/30">
                    <div>
                      <h5 className="font-medium text-neutral-100">
                        Jackfruit Tacos
                      </h5>
                      <p className="text-xs text-neutral-400">
                        Spiced jackfruit with slaw and avocado
                      </p>
                    </div>
                    <span className="text-sm text-emerald-400">$22</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between pt-4 border-t border-white/10">
              <p className="text-xs text-neutral-400">
                Menu items and prices subject to seasonal availability
              </p>
              <div className="flex gap-3">
                <a
                  href="#menu"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-neutral-800/60 px-3 py-2 text-sm hover:bg-neutral-800"
                >
                  <BookOpen className="h-4 w-4" />
                  View Full Menu
                </a>
                <button
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-500/90 px-4 py-2.5 text-sm font-medium text-neutral-900 hover:bg-emerald-400"
                  onClick={() => setShowReservationModal(true)}
                >
                  <Calendar className="h-4 w-4" />
                  Reserve Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reservation Modal */}
      <ReservationModal
        isOpen={showReservationModal}
        onClose={() => setShowReservationModal(false)}
      />
    </>
  );
};
