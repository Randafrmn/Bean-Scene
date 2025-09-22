'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Testimonial {
  id: number;
  name: string;
  position: string;
  content: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Jonny Thomas",
    position: "Project Manager",
    content: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.",
    avatar: "👤"
  },
  {
    id: 2,
    name: "Sarah Johnson",
    position: "Coffee Enthusiast",
    content: "Bean Scene has completely transformed my morning routine. The quality of their coffee is exceptional, and the atmosphere in their cafe is just perfect for starting the day. I can't imagine my mornings without their amazing brews.",
    avatar: "👩‍💼"
  },
  {
    id: 3,
    name: "Michael Chen",
    position: "Software Developer",
    content: "As a developer who works late hours, Bean Scene's 24/7 service is a lifesaver. Their coffee keeps me energized and focused during those long coding sessions. The variety of options never gets old.",
    avatar: "👨‍💻"
  },
  {
    id: 4,
    name: "Emily Rodriguez",
    position: "Marketing Director",
    content: "The premium coffee experience at Bean Scene is unmatched. Every cup tells a story of quality and craftsmanship. It's not just coffee, it's an experience that elevates my entire day.",
    avatar: "👩‍🎨"
  }
];

export default function TestimonialSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const navigationRef = useRef<HTMLDivElement>(null);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  // Navigation functions
  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
    setIsAutoPlaying(false); // Stop auto-play when user manually navigates
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
    setIsAutoPlaying(false); // Stop auto-play when user manually navigates
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false); // Stop auto-play when user manually navigates
  };

  // Resume auto-play after 10 seconds of inactivity
  useEffect(() => {
    if (!isAutoPlaying) {
      const timeout = setTimeout(() => {
        setIsAutoPlaying(true);
      }, 10000);
      return () => clearTimeout(timeout);
    }
  }, [isAutoPlaying]);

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

      // Subtitle animation
      gsap.fromTo(subtitleRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: 0.2,
          scrollTrigger: {
            trigger: subtitleRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Testimonial card animation
      gsap.fromTo(cardRef.current,
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          delay: 0.4,
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Navigation animation
      gsap.fromTo(navigationRef.current,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          delay: 1,
          scrollTrigger: {
            trigger: navigationRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Animate testimonial change
  useEffect(() => {
    if (cardRef.current) {
      gsap.fromTo(cardRef.current,
        { opacity: 0, x: 50 },
        { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }
      );
    }
  }, [currentIndex]);

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-br from-amber-50 to-orange-50 relative overflow-hidden">
      {/* Decorative chocolate splashes */}
      <div className="absolute top-8 right-8 w-32 h-32 opacity-20">
        <div className="relative">
          {/* Top right splash */}
          <div className="absolute top-0 right-0 w-24 h-16 bg-gradient-to-br from-amber-800 to-orange-900 rounded-full transform rotate-12 opacity-60"></div>
          <div className="absolute top-4 right-8 w-16 h-12 bg-gradient-to-br from-amber-700 to-orange-800 rounded-full transform rotate-45 opacity-40"></div>
          <div className="absolute top-8 right-12 w-8 h-8 bg-gradient-to-br from-amber-800 to-orange-900 rounded-full transform rotate-12 opacity-50"></div>
          <div className="absolute top-12 right-4 w-6 h-6 bg-gradient-to-br from-amber-700 to-orange-800 rounded-full transform -rotate-12 opacity-30"></div>
        </div>
      </div>

      <div className="absolute bottom-8 left-8 w-28 h-28 opacity-20">
        <div className="relative">
          {/* Bottom left splash */}
          <div className="absolute bottom-0 left-0 w-20 h-14 bg-gradient-to-br from-amber-800 to-orange-900 rounded-full transform -rotate-12 opacity-60"></div>
          <div className="absolute bottom-4 left-6 w-12 h-10 bg-gradient-to-br from-amber-700 to-orange-800 rounded-full transform -rotate-45 opacity-40"></div>
          <div className="absolute bottom-8 left-10 w-6 h-6 bg-gradient-to-br from-amber-800 to-orange-900 rounded-full transform rotate-12 opacity-50"></div>
          <div className="absolute bottom-12 left-2 w-5 h-5 bg-gradient-to-br from-amber-700 to-orange-800 rounded-full transform -rotate-12 opacity-30"></div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 
            ref={titleRef}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-amber-900 leading-tight mb-6"
          >
            Our coffee perfection feedback
          </h2>
          <p 
            ref={subtitleRef}
            className="text-lg md:text-xl text-amber-700 max-w-2xl mx-auto"
          >
            Our customers has amazing things to say about us
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="max-w-4xl mx-auto">
          <div 
            ref={cardRef}
            className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl p-8 md:p-12 shadow-2xl border-2 border-amber-200 relative"
          >
            {/* Quote marks */}
            <div 
              ref={quoteRef}
              className="absolute top-4 left-4 text-6xl font-bold text-amber-800 opacity-60"
            >
              &quot;&quot;
            </div>

            {/* Testimonial content */}
            <div className="pt-8 pl-4">
              <blockquote className="text-lg md:text-xl text-amber-800 leading-relaxed mb-8 font-serif">
                {testimonials[currentIndex].content}
              </blockquote>

              {/* Customer profile */}
              <div ref={profileRef} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-200 to-orange-200 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <span className="text-2xl">{testimonials[currentIndex].avatar}</span>
                </div>
                <h4 className="text-2xl font-bold text-amber-900 mb-2 font-serif">{testimonials[currentIndex].name}</h4>
                <p className="text-lg text-amber-700 font-serif">{testimonials[currentIndex].position}</p>
              </div>
            </div>

            {/* Navigation arrows */}
            <div 
              ref={navigationRef}
              className="absolute top-1/2 -left-8 transform -translate-y-1/2 flex flex-col space-y-4"
            >
              <button 
                onClick={goToPrevious}
                className="w-14 h-14 bg-gradient-to-br from-amber-400 to-orange-400 rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:from-amber-500 hover:to-orange-500 transform hover:scale-105"
                aria-label="Previous testimonial"
              >
                <svg className="w-6 h-6 text-amber-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button 
                onClick={goToNext}
                className="w-14 h-14 bg-gradient-to-br from-amber-400 to-orange-400 rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:from-amber-500 hover:to-orange-500 transform hover:scale-105"
                aria-label="Next testimonial"
              >
                <svg className="w-6 h-6 text-amber-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Dot indicators */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-amber-600 scale-125' 
                      : 'bg-amber-300 hover:bg-amber-500'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
