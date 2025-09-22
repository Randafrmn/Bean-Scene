'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import Link from 'next/link';

interface HamburgerMenuProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function HamburgerMenu({ isOpen, onToggle }: HamburgerMenuProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const line3Ref = useRef<HTMLDivElement>(null);
  const menuItemsRef = useRef<HTMLDivElement[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const tl = gsap.timeline();

    if (isOpen) {
      // Hamburger to X animation
      gsap.set([line1Ref.current, line2Ref.current, line3Ref.current], { transformOrigin: "center" });
      
      tl.to(line1Ref.current, { 
        rotation: 45, 
        y: 8, 
        duration: 0.3, 
        ease: "power2.out" 
      })
      .to(line2Ref.current, { 
        scaleX: 0, 
        duration: 0.2, 
        ease: "power2.out" 
      }, "-=0.2")
      .to(line3Ref.current, { 
        rotation: -45, 
        y: -8, 
        duration: 0.3, 
        ease: "power2.out" 
      }, "-=0.3");

      // Menu overlay animation
      gsap.set(overlayRef.current, { display: "block" });
      gsap.fromTo(overlayRef.current, 
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: "power2.out" }
      );

      // Menu slide in - simple and clean
      gsap.fromTo(menuRef.current,
        { 
          x: "100%"
        },
        { 
          x: "0%",
          duration: 0.4,
          ease: "power2.out"
        }
      );

      // Simple fade in for menu items
      gsap.fromTo(menuItemsRef.current,
        { 
          opacity: 0,
          y: 20
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.3,
          stagger: 0.05,
          delay: 0.2,
          ease: "power2.out"
        }
      );

    } else {
      // X to hamburger animation
      tl.to([line1Ref.current, line3Ref.current], { 
        rotation: 0, 
        y: 0, 
        duration: 0.3, 
        ease: "power2.out" 
      })
      .to(line2Ref.current, { 
        scaleX: 1, 
        duration: 0.2, 
        ease: "power2.out" 
      }, "-=0.1");

      // Menu items fade out
      gsap.to(menuItemsRef.current, {
        opacity: 0,
        y: -10,
        duration: 0.15,
        stagger: 0.03,
        ease: "power2.in"
      });

      // Menu slide out
      gsap.to(menuRef.current, {
        x: "100%",
        duration: 0.3,
        delay: 0.15,
        ease: "power2.in"
      });

      // Overlay fade out
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.25,
        delay: 0.25,
        ease: "power2.in",
        onComplete: () => {
          gsap.set(overlayRef.current, { display: "none" });
        }
      });
    }
  }, [isOpen, mounted]);

  if (!mounted) {
    return (
      <button className="md:hidden relative z-50 w-8 h-8 flex flex-col justify-center items-center space-y-1">
        <div className="w-6 h-0.5 bg-white"></div>
        <div className="w-6 h-0.5 bg-white"></div>
        <div className="w-6 h-0.5 bg-white"></div>
      </button>
    );
  }

  return (
    <>
      {/* Hamburger Button */}
      <button
        onClick={onToggle}
        className="md:hidden relative z-50 w-8 h-8 flex flex-col justify-center items-center space-y-1 focus:outline-none"
        aria-label="Toggle menu"
      >
        <div
          ref={line1Ref}
          className="w-6 h-0.5 bg-white transition-colors duration-300"
        />
        <div
          ref={line2Ref}
          className="w-6 h-0.5 bg-white transition-colors duration-300"
        />
        <div
          ref={line3Ref}
          className="w-6 h-0.5 bg-white transition-colors duration-300"
        />
      </button>

      {/* Menu Overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 hidden"
        onClick={onToggle}
      />

      {/* Mobile Menu */}
      <div
        ref={menuRef}
        className="fixed top-0 right-0 h-full w-64 max-w-[75vw] bg-gradient-to-b from-slate-900/95 via-slate-800/95 to-slate-900/95 backdrop-blur-xl border-l border-white/20 shadow-2xl z-45"
        style={{ display: isOpen ? 'block' : 'none' }}
      >
        {/* Menu Content */}
        <div className="h-full flex flex-col pt-16 px-6 relative">
          {/* Decorative Elements */}
          <div className="absolute top-6 right-6 w-8 h-8 bg-gradient-to-br from-amber-400/20 to-orange-400/20 rounded-full blur-lg"></div>
          <div className="absolute bottom-16 left-6 w-6 h-6 bg-gradient-to-br from-yellow-400/20 to-amber-400/20 rounded-full blur-md"></div>
          
          {/* Menu Items */}
          <nav className="flex-1 flex flex-col justify-center space-y-4">
            {[
              { href: '/', label: 'Home', icon: '🏠' },
              { href: '/menu', label: 'Menu', icon: '☕' },
              { href: '/about', label: 'About Us', icon: '👥' },
              { href: '/contact', label: 'Contact Us', icon: '📞' }
            ].map((item, index) => (
              <div
                key={item.href}
                ref={(el) => { if (el) menuItemsRef.current[index] = el; }}
              >
                <Link
                  href={item.href}
                  onClick={onToggle}
                  className="flex items-center space-x-3 text-white text-lg font-medium hover:text-amber-300 transition-all duration-300 group py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/10 hover:border-white/20"
                >
                  <span className="text-xl opacity-70 group-hover:opacity-100 transition-opacity duration-300">{item.icon}</span>
                  <span className="relative">
                    {item.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-300 group-hover:w-full transition-all duration-500"></span>
                  </span>
                </Link>
              </div>
            ))}
          </nav>

          {/* Auth Buttons */}
          <div className="pb-8 space-y-3">
            <div
              ref={(el) => { if (el) menuItemsRef.current[4] = el; }}
            >
              <Link
                href="/signin"
                onClick={onToggle}
                className="block text-white/90 text-base hover:text-white transition-colors duration-300 text-center py-3 px-4 rounded-lg bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/10 hover:border-white/20"
              >
                Sign In
              </Link>
            </div>
            <div
              ref={(el) => { if (el) menuItemsRef.current[5] = el; }}
            >
              <Link
                href="/signup"
                onClick={onToggle}
                className="block bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold py-3 px-6 rounded-xl text-center transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Sign Up
              </Link>
            </div>
          </div>

          {/* Brand */}
          <div className="pb-6">
            <div className="text-center">
              <div className="text-white/40 text-xs font-medium tracking-wider">BEAN SCENE</div>
              <div className="text-white/20 text-xs mt-1">Premium Coffee</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
