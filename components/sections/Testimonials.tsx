'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { siteConfig } from '../../config/site';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Food Blogger",
    content: "GreenFork has completely changed my perspective on plant-based dining. Every dish is a masterpiece of flavors and textures. The Mushroom Wellington is absolutely divine!",
    rating: 5,
    image: "/images/team/manager-sarah-600.jpg"
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Regular Customer",
    content: "As someone who was skeptical about vegetarian food, I'm now a convert. The creativity and attention to detail in every dish is remarkable. My family and I dine here weekly!",
    rating: 5,
    image: "/images/team/chef-elena-600.jpg"
  },
  {
    id: 3,
    name: "Emma Williams",
    role: "Health Coach",
    content: "Finally, a restaurant that proves healthy food can be incredibly delicious. The fresh ingredients and innovative recipes make every visit a culinary adventure.",
    rating: 5,
    image: "/images/team/kitchen-team-1200.jpg"
  },
  {
    id: 4,
    name: "David Martinez",
    role: "Local Chef",
    content: "The quality of ingredients and the skill of the chefs at GreenFork is unmatched. Even as a professional chef, I'm consistently impressed by their plant-based creations.",
    rating: 5,
    image: "/images/restaurant/interior-dining-1200.jpg"
  },
  {
    id: 5,
    name: "Lisa Thompson",
    role: "Yoga Instructor",
    content: "GreenFork aligns perfectly with my wellness lifestyle. The food nourishes both body and soul. It's my go-to spot for mindful dining with friends.",
    rating: 5,
    image: "/images/restaurant/patio-1200.jpg"
  }
];

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="testimonials" className="py-20 bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-in show" style={{'--delay': '100ms'} as React.CSSProperties}>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-serif" style={{fontFamily: "'Cormorant Garamond', serif"}}>
            What Our Guests Say
          </h2>
          <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our valued customers have to say about their dining experiences.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-neutral-800/50 border border-white/10 rounded-3xl shadow-2xl backdrop-blur-xl p-8 md:p-12 animate-in show" style={{'--delay': '200ms'} as React.CSSProperties}>
            <div className="flex items-center justify-center mb-6">
              <Quote className="w-12 h-12 text-emerald-400" />
            </div>
            
            <div className="flex justify-center mb-6">
              {[...Array(currentTestimonial.rating)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
              ))}
            </div>

            <blockquote className="text-xl md:text-2xl text-neutral-200 text-center mb-8 italic leading-relaxed">
              "{currentTestimonial.content}"
            </blockquote>

            <div className="flex items-center justify-center">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Image
                    src={currentTestimonial.image}
                    alt={currentTestimonial.name}
                    width={60}
                    height={60}
                    className="rounded-full object-cover ring-2 ring-emerald-400/50"
                  />
                </div>
                <div>
                  <div className="font-semibold text-white text-lg">
                    {currentTestimonial.name}
                  </div>
                  <div className="text-neutral-400">
                    {currentTestimonial.role}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center mt-8 space-x-4">
            <button
              onClick={prevTestimonial}
              className="p-2 rounded-full bg-neutral-800/60 border border-white/10 shadow-md hover:shadow-lg hover:bg-neutral-700 transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6 text-neutral-300" />
            </button>
            
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentIndex ? 'bg-emerald-400' : 'bg-neutral-600'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            
            <button
              onClick={nextTestimonial}
              className="p-2 rounded-full bg-neutral-800/60 border border-white/10 shadow-md hover:shadow-lg hover:bg-neutral-700 transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6 text-neutral-300" />
            </button>
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-neutral-800/50 border border-white/10 p-6 rounded-2xl animate-in show" style={{'--delay': '300ms'} as React.CSSProperties}>
            <div className="text-3xl font-bold text-emerald-400 mb-2">250+</div>
            <div className="text-neutral-400">5-Star Reviews</div>
          </div>
          <div className="bg-neutral-800/50 border border-white/10 p-6 rounded-2xl animate-in show" style={{'--delay': '400ms'} as React.CSSProperties}>
            <div className="text-3xl font-bold text-emerald-400 mb-2">50K+</div>
            <div className="text-neutral-400">Happy Customers</div>
          </div>
          <div className="bg-neutral-800/50 border border-white/10 p-6 rounded-2xl animate-in show" style={{'--delay': '500ms'} as React.CSSProperties}>
            <div className="text-3xl font-bold text-emerald-400 mb-2">8+</div>
            <div className="text-neutral-400">Years of Excellence</div>
          </div>
        </div>
      </div>
    </section>
  );
};