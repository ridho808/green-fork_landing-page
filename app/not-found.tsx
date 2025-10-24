import Link from "next/link";
import { Home, Search, ArrowRight } from "lucide-react";
import { siteConfig, contactInfo } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found | Green Fork",
  description: "The page you're looking for doesn't exist. Find your way back to Green Fork's plant-based menu and reservation system.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-neutral-900 flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        {/* 404 Number */}
        <div className="mb-8 animate-in show" style={{'--delay': '100ms'} as React.CSSProperties}>
          <h1 className="text-8xl md:text-9xl font-bold text-emerald-400 mb-4 font-serif" style={{fontFamily: "'Cormorant Garamond', serif"}}>
            404
          </h1>
          <p className="text-xl text-neutral-300 mb-2">
            Page Not Found
          </p>
          <p className="text-neutral-400 max-w-md mx-auto">
            The plant-based dish you're looking for seems to have wandered off the menu.
          </p>
        </div>

        {/* Action Options */}
        <div className="grid md:grid-cols-2 gap-6 mb-8 animate-in show" style={{'--delay': '200ms'} as React.CSSProperties}>
          <Link 
            href="/"
            className="group bg-neutral-800/50 border border-white/10 rounded-2xl p-6 hover:border-emerald-500/30 transition-all duration-300"
          >
            <Home className="w-8 h-8 text-emerald-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-lg font-semibold text-white mb-2">
              Back to Home
            </h3>
            <p className="text-neutral-400 text-sm">
              Return to our main page and explore the menu
            </p>
          </Link>

          <Link 
            href="#menu"
            className="group bg-neutral-800/50 border border-white/10 rounded-2xl p-6 hover:border-emerald-500/30 transition-all duration-300"
          >
            <Search className="w-8 h-8 text-emerald-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-lg font-semibold text-white mb-2">
              Browse Menu
            </h3>
            <p className="text-neutral-400 text-sm">
              Discover our plant-based dishes and drinks
            </p>
          </Link>
        </div>

        {/* Popular Pages */}
        <div className="bg-emerald-500/10 rounded-2xl p-6 border border-emerald-500/20 animate-in show" style={{'--delay': '300ms'} as React.CSSProperties}>
          <h3 className="text-xl font-semibold text-white mb-4">
            Popular Pages
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link 
              href="#menu"
              className="flex items-center gap-2 text-neutral-300 hover:text-emerald-400 transition-colors p-2 rounded-lg hover:bg-neutral-800/30"
            >
              Menu
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link 
              href="#about"
              className="flex items-center gap-2 text-neutral-300 hover:text-emerald-400 transition-colors p-2 rounded-lg hover:bg-neutral-800/30"
            >
              About
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link 
              href="#gallery"
              className="flex items-center gap-2 text-neutral-300 hover:text-emerald-400 transition-colors p-2 rounded-lg hover:bg-neutral-800/30"
            >
              Gallery
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link 
              href="#contact"
              className="flex items-center gap-2 text-neutral-300 hover:text-emerald-400 transition-colors p-2 rounded-lg hover:bg-neutral-800/30"
            >
              Contact
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Help Section */}
        <div className="mt-8 text-center animate-in show" style={{'--delay': '400ms'} as React.CSSProperties}>
          <p className="text-neutral-400 mb-4">
            Still can't find what you're looking for?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href={`mailto:${contactInfo.email}?subject=Website%20Issue&body=I%20found%20an%20issue%20on%20your%20website.`}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500/90 px-6 py-3 text-sm font-medium text-neutral-900 hover:bg-emerald-400 transition-colors"
            >
              Report Issue
            </a>
            <Link 
              href="/"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-neutral-800/60 px-6 py-3 text-sm text-neutral-300 hover:bg-neutral-800 transition-colors"
            >
              Make Reservation
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}