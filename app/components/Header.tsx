'use client';

import Link from 'next/link';
import { useState } from 'react';
import HamburgerMenu from './HamburgerMenu';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="absolute top-0 left-0 w-full z-50">
      <nav className="container mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          {/* Logo - Dark rounded container */}
          <Link 
            href="/" 
            className="bg-black/60 backdrop-blur-sm border border-white/20 rounded-xl px-6 py-3 text-white text-xl font-bold tracking-tight hover:bg-black/70 transition-all duration-300 shadow-lg"
          >
            Bean Scene
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              href="/" 
              className="text-white hover:text-yellow-400 transition-colors duration-300 font-medium"
            >
              Home
            </Link>
            <Link 
              href="/menu" 
              className="text-white hover:text-yellow-400 transition-colors duration-300 font-medium"
            >
              Menu
            </Link>
            <Link 
              href="/about" 
              className="text-white hover:text-yellow-400 transition-colors duration-300 font-medium"
            >
              About Us
            </Link>
            <Link 
              href="/contact" 
              className="text-white hover:text-yellow-400 transition-colors duration-300 font-medium"
            >
              Contact Us
            </Link>
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link 
              href="/signin" 
              className="bg-black/60 backdrop-blur-sm border border-white/20 rounded-xl px-6 py-3 text-white font-medium hover:bg-black/70 transition-all duration-300 shadow-lg"
            >
              Sign In
            </Link>
            <Link 
              href="/signup" 
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile Hamburger Menu */}
          <HamburgerMenu isOpen={isMenuOpen} onToggle={toggleMenu} />
        </div>
      </nav>
    </header>
  );
}
