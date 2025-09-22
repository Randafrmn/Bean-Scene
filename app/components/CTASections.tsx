'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CTASections() {
  const section1Ref = useRef<HTMLDivElement>(null);
  const section2Ref = useRef<HTMLDivElement>(null);
  const text1Ref = useRef<HTMLDivElement>(null);
  const button1Ref = useRef<HTMLButtonElement>(null);
  const text2Ref = useRef<HTMLDivElement>(null);
  const button2Ref = useRef<HTMLButtonElement>(null);
  const illustration2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section 1 - Get Started Today
      gsap.fromTo(text1Ref.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: text1Ref.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      gsap.fromTo(button1Ref.current,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          delay: 0.2,
          scrollTrigger: {
            trigger: button1Ref.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Section 2 - Amazing Morning
      gsap.fromTo(text2Ref.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: text2Ref.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      gsap.fromTo(button2Ref.current,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          delay: 0.2,
          scrollTrigger: {
            trigger: button2Ref.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      gsap.fromTo(illustration2Ref.current,
        { opacity: 0, x: 50, scale: 0.8 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.8,
          delay: 0.3,
          scrollTrigger: {
            trigger: illustration2Ref.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, { section1Ref, section2Ref });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Get Started Today Section */}
      <section ref={section1Ref} className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center">
          <div ref={text1Ref} className="max-w-4xl mx-auto space-y-6">
            <p className="text-lg md:text-xl text-amber-700 leading-relaxed">
              Great ideas start with great coffee, lets help you achieve that
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-amber-900 leading-tight">
              Get started today.
            </h2>
          </div>
          
          <button 
            ref={button1Ref}
            className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold px-12 py-4 rounded-xl text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 mt-8"
          >
            Join Us
          </button>
        </div>
      </section>

      {/* Amazing Morning Section */}
      <section ref={section2Ref} className="py-20 bg-gradient-to-br from-amber-900 via-amber-800 to-orange-900 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-24 h-24 bg-white rounded-full blur-2xl"></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white rounded-full blur-xl"></div>
        </div>

        <div className="container mx-auto px-6 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div ref={text2Ref} className="text-white space-y-8">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Get a chance to have an Amazing morning
              </h2>
              
              <p className="text-lg md:text-xl text-white/90 leading-relaxed">
                We are giving you are one time opportunity to experience a better life with coffee.
              </p>
              
              <button 
                ref={button2Ref}
                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold px-12 py-4 rounded-xl text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Order Now
              </button>
            </div>

            {/* Right Illustration */}
            <div ref={illustration2Ref} className="relative flex justify-center items-center">
              <div className="relative">
                {/* Coffee cup illustration */}
                <div className="w-80 h-80 bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center">
                  <div className="w-60 h-60 bg-gradient-to-br from-white/30 to-white/20 backdrop-blur-sm border border-white/30 rounded-full flex items-center justify-center">
                    <div className="w-40 h-40 bg-gradient-to-br from-white/40 to-white/30 backdrop-blur-sm border border-white/40 rounded-full flex items-center justify-center">
                      <span className="text-6xl">☕</span>
                    </div>
                  </div>
                </div>

                {/* Coffee label */}
                <div className="absolute -bottom-4 -right-4 bg-white/90 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg">
                  <span className="text-amber-800 font-bold text-sm">Coffee</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
