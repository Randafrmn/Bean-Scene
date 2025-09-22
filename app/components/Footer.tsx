'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Logo animation
      gsap.fromTo(logoRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: logoRef.current,
            start: "top 90%",
            end: "bottom 10%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Social links animation
      gsap.fromTo(socialRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: 0.2,
          scrollTrigger: {
            trigger: socialRef.current,
            start: "top 90%",
            end: "bottom 10%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Links sections animation
      linksRef.current.forEach((section, index) => {
        if (section) {
          gsap.fromTo(section,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              delay: 0.4 + (index * 0.1),
              scrollTrigger: {
                trigger: section,
                start: "top 90%",
                end: "bottom 10%",
                toggleActions: "play none none reverse"
              }
            }
          );
        }
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const socialLinks = [
    { name: 'Facebook', icon: '📘', href: '#' },
    { name: 'Twitter', icon: '🐦', href: '#' },
    { name: 'Instagram', icon: '📷', href: '#' },
    { name: 'YouTube', icon: '📺', href: '#' }
  ];

  const footerLinks = {
    About: [
      { name: 'Menu', href: '/menu' },
      { name: 'Features', href: '/features' },
      { name: 'News & Blogs', href: '/news' },
      { name: 'Help & Supports', href: '/help' }
    ],
    Company: [
      { name: 'How we work', href: '/how-we-work' },
      { name: 'Terms of service', href: '/terms' },
      { name: 'Pricing', href: '/pricing' },
      { name: 'FAQ', href: '/faq' }
    ],
    'Contact Us': [
      { name: '123 Coffee Street, Bean City', href: '#' },
      { name: '+1 (555) 123-4567', href: 'tel:+15551234567' },
      { name: 'hello@beanscene.com', href: 'mailto:hello@beanscene.com' },
      { name: 'www.beanscene.com', href: 'https://beanscene.com' }
    ]
  };

  return (
    <footer ref={footerRef} className="bg-gradient-to-br from-amber-900 via-amber-800 to-orange-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-24 h-24 bg-white rounded-full blur-2xl"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white rounded-full blur-xl"></div>
      </div>

      <div className="container mx-auto px-6 py-16 relative">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div ref={logoRef} className="space-y-6">
              <Link href="/" className="text-white text-3xl font-bold">
                Bean Scene
              </Link>
              <p className="text-white/80 leading-relaxed">
                Premium coffee experience that brings joy to your morning routine. 
                Discover the finest blends crafted with passion and care.
              </p>
              
              {/* Social Links */}
              <div ref={socialRef} className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <Link
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-1"
                    aria-label={social.name}
                  >
                    <span className="text-lg">{social.icon}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([title, links], index) => (
            <div 
              key={title}
              ref={(el) => { linksRef.current[index] = el; }}
              className="space-y-6"
            >
              <h3 className="text-white text-xl font-bold">{title}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href}
                      className="text-white/80 hover:text-white transition-colors duration-300 hover:underline"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-white/70 text-sm">
              © 2024 Bean Scene. All rights reserved.
            </p>
            <p className="text-white/70 text-sm">
              Made with ☕ and ❤️ for coffee lovers
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
