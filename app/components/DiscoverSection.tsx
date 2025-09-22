'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function DiscoverSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const illustrationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(titleRef.current, 
        { opacity: 0, y: 50 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8,
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Text animation
      gsap.fromTo(textRef.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          delay: 0.2,
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Button animation
      gsap.fromTo(buttonRef.current,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          delay: 0.4,
          scrollTrigger: {
            trigger: buttonRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Illustration animation
      gsap.fromTo(illustrationRef.current,
        { opacity: 0, x: 50, scale: 0.8 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1,
          delay: 0.3,
          scrollTrigger: {
            trigger: illustrationRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <h2 
              ref={titleRef}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-amber-900 leading-tight"
            >
              Discover the best coffee
            </h2>
            
            <div ref={textRef} className="space-y-6">
              <p className="text-lg md:text-xl text-amber-800 leading-relaxed">
                Bean Scene is a coffee shop that provides you with high quality coffee 
                that helps boost your mood and inspires your day. Come and visit our 
                cafe to enjoy unlimited refills of coffee.
              </p>
              
              <button 
                ref={buttonRef}
                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Right Illustration */}
          <div ref={illustrationRef} className="relative flex justify-center items-center">
            {/* Coffee Bean Cup Illustration */}
            <div className="relative w-80 h-80 md:w-96 md:h-96">
              {/* Coffee beans forming cup shape */}
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Cup silhouette made of coffee beans */}
                <div className="relative">
                  {/* Cup outline */}
                  <div className="w-48 h-48 border-8 border-amber-600 rounded-full opacity-20"></div>
                  
                  {/* Coffee beans scattered around */}
                  <div className="absolute -top-4 -left-4 w-6 h-4 bg-amber-800 rounded-full transform rotate-12"></div>
                  <div className="absolute -top-2 left-8 w-5 h-3 bg-amber-700 rounded-full transform -rotate-12"></div>
                  <div className="absolute top-4 -left-8 w-4 h-3 bg-amber-600 rounded-full transform rotate-45"></div>
                  <div className="absolute top-8 left-4 w-5 h-3 bg-amber-800 rounded-full transform -rotate-30"></div>
                  <div className="absolute top-12 -left-2 w-4 h-3 bg-amber-700 rounded-full transform rotate-60"></div>
                  
                  <div className="absolute -top-4 -right-4 w-6 h-4 bg-amber-800 rounded-full transform -rotate-12"></div>
                  <div className="absolute -top-2 right-8 w-5 h-3 bg-amber-700 rounded-full transform rotate-12"></div>
                  <div className="absolute top-4 -right-8 w-4 h-3 bg-amber-600 rounded-full transform -rotate-45"></div>
                  <div className="absolute top-8 right-4 w-5 h-3 bg-amber-800 rounded-full transform rotate-30"></div>
                  <div className="absolute top-12 -right-2 w-4 h-3 bg-amber-700 rounded-full transform -rotate-60"></div>
                  
                  <div className="absolute bottom-8 left-0 w-5 h-3 bg-amber-800 rounded-full transform rotate-45"></div>
                  <div className="absolute bottom-4 left-12 w-4 h-3 bg-amber-700 rounded-full transform -rotate-30"></div>
                  <div className="absolute bottom-8 right-0 w-5 h-3 bg-amber-800 rounded-full transform -rotate-45"></div>
                  <div className="absolute bottom-4 right-12 w-4 h-3 bg-amber-700 rounded-full transform rotate-30"></div>
                </div>
              </div>
            </div>

            {/* Decorative splash */}
            <div className="absolute -bottom-8 -left-8 w-16 h-16 bg-gradient-to-br from-amber-300 to-orange-300 rounded-full opacity-30 blur-sm"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
