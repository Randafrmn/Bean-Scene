'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface CoffeeItem {
  name: string;
  price: string;
  image: string;
  description: string;
}

const coffeeItems: CoffeeItem[] = [
  {
    name: "Cappuccino",
    price: "$8.50",
    image: "☕",
    description: "Rich espresso with steamed milk foam"
  },
  {
    name: "Chai Latte",
    price: "$8.50", 
    image: "🧋",
    description: "Spiced tea with steamed milk"
  },
  {
    name: "Macchiato",
    price: "$8.50",
    image: "🥤",
    description: "Espresso with a dollop of foam"
  },
  {
    name: "Espresso",
    price: "$8.50",
    image: "☕",
    description: "Pure concentrated coffee shot"
  }
];

export default function MenuSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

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

      // Cards staggered animation
      cardsRef.current.forEach((card, index) => {
        if (card) {
          gsap.fromTo(card,
            { opacity: 0, y: 50, scale: 0.9 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.6,
              delay: 0.4 + (index * 0.1),
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
                end: "bottom 15%",
                toggleActions: "play none none reverse"
              }
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 
            ref={titleRef}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-amber-900 leading-tight mb-6"
          >
            Enjoy a new blend of coffee style
          </h2>
          <p 
            ref={subtitleRef}
            className="text-lg md:text-xl text-amber-700 max-w-2xl mx-auto"
          >
            Explore all flavours of coffee with us. There is always a new cup worth experiencing.
          </p>
        </div>

        {/* Coffee Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {coffeeItems.map((item, index) => (
            <div
              key={item.name}
              ref={(el) => { cardsRef.current[index] = el; }}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-amber-100 hover:border-amber-200 transform hover:-translate-y-2"
            >
              {/* Coffee Image */}
              <div className="h-48 bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center relative overflow-hidden">
                <div className="text-6xl opacity-80 group-hover:scale-110 transition-transform duration-300">
                  {item.image}
                </div>
                
                {/* Decorative elements */}
                <div className="absolute top-4 right-4 w-8 h-8 bg-amber-300/30 rounded-full blur-sm"></div>
                <div className="absolute bottom-4 left-4 w-6 h-6 bg-orange-300/30 rounded-full blur-sm"></div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-amber-900 mb-2">{item.name}</h3>
                <p className="text-amber-600 text-sm mb-4">{item.description}</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-amber-800">{item.price}</span>
                  <button className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold px-6 py-2 rounded-lg text-sm transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105">
                    Order Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Decorative splash */}
        <div className="relative mt-16">
          <div className="absolute top-8 right-8 w-20 h-20 bg-gradient-to-br from-amber-300 to-orange-300 rounded-full opacity-20 blur-xl"></div>
        </div>
      </div>
    </section>
  );
}
