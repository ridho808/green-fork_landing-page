import React from 'react';
import Image from 'next/image';
import { ChefHat, Heart, Leaf } from 'lucide-react';
import { siteConfig, restaurantInfo } from '../../config/site';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-in show" style={{'--delay': '100ms'} as React.CSSProperties}>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-serif" style={{fontFamily: "'Cormorant Garamond', serif"}}>
            Our Story
          </h2>
          <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
            From a small kitchen dream to a beloved culinary destination, {siteConfig.name} has been serving 
            delicious plant-based cuisine since {restaurantInfo.established}.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative animate-in slide-right show" style={{'--delay': '200ms'} as React.CSSProperties}>
            <Image
              src="/images/ingredients/chef-preparing-800.jpg"
              alt="Chef preparing fresh ingredients"
              width={600}
              height={400}
              className="rounded-2xl shadow-2xl image-hover"
            />
          </div>
          
          <div className="animate-in slide-left show" style={{'--delay': '300ms'} as React.CSSProperties}>
            <h3 className="text-2xl font-bold text-white mb-4 font-serif" style={{fontFamily: "'Cormorant Garamond', serif"}}>
              Crafting Memories Through Food
            </h3>
            <p className="text-neutral-300 mb-6">
              Founded by Chef Elena Rodriguez, GreenFork was born from a passion for creating 
              delicious, sustainable food that brings people together. Our commitment to using only 
              the freshest organic ingredients has made us a favorite among health-conscious diners 
              and food enthusiasts alike.
            </p>
            <p className="text-neutral-300 mb-6">
              Every dish tells a story of local farms, seasonal ingredients, and culinary innovation. 
              We believe that healthy food should never compromise on taste, and our menu reflects 
              this philosophy with creative preparations that celebrate the natural flavors of plants.
            </p>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-400">8+</div>
                <div className="text-sm text-neutral-400">Years of Excellence</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-400">50K+</div>
                <div className="text-sm text-neutral-400">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-400">100+</div>
                <div className="text-sm text-neutral-400">Menu Items</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6 rounded-2xl border border-white/10 bg-neutral-800/50 animate-in show" style={{'--delay': '400ms'} as React.CSSProperties}>
            <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Leaf className="w-8 h-8 text-emerald-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">100% Organic</h3>
            <p className="text-neutral-400">
              We source only the finest organic ingredients from local farms who share our commitment to sustainability.
            </p>
          </div>

          <div className="text-center p-6 rounded-2xl border border-white/10 bg-neutral-800/50 animate-in show" style={{'--delay': '500ms'} as React.CSSProperties}>
            <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <ChefHat className="w-8 h-8 text-emerald-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Expert Chefs</h3>
            <p className="text-neutral-400">
              Our culinary team brings years of experience and creativity to every dish, ensuring exceptional taste and presentation.
            </p>
          </div>

          <div className="text-center p-6 rounded-2xl border border-white/10 bg-neutral-800/50 animate-in show" style={{'--delay': '600ms'} as React.CSSProperties}>
            <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-emerald-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Made with Love</h3>
            <p className="text-neutral-400">
              Every meal is prepared with care and attention to detail, ensuring a memorable dining experience for our guests.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};