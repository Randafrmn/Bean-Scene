import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/coffee_image.svg"
          alt="Coffee background with beans and cup"
          fill
          className="object-cover"
          priority
        />
        {/* Modern gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-8 items-center min-h-[80vh]">
          {/* Left Content */}
          <div className="text-white space-y-4">

            {/* Subtitle */}
            <p className="pt-2 text-xl md:text-2xl font-light tracking-wide text-white/80">
              We&apos;ve got your morning covered with
            </p>
            
            {/* Main Heading */}
            <h1 className="text-7xl md:text-8xl lg:text-9xl font-bold leading-[0.9] tracking-tight">
              <span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">
                Coffee
              </span>
            </h1>
            
            {/* Description */}
            <div className="max-w-lg space-y-6">
              <p className="text-lg md:text-xl leading-relaxed text-white/90 font-light">
                It is best to start your day with a cup of coffee. Discover the 
                best flavours coffee you will ever have. We provide the best 
                for our customers.
              </p>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <button className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold px-8 py-4 rounded-2xl text-lg transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105">
                Order Now
              </button>
              <button className="border-2 border-white/30 hover:border-white/60 text-white font-medium px-8 py-4 rounded-2xl text-lg transition-all duration-300 backdrop-blur-sm hover:bg-white/10">
                View Menu
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-white">500+</div>
                <div className="text-sm text-white/70">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">50+</div>
                <div className="text-sm text-white/70">Coffee Variants</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">24/7</div>
                <div className="text-sm text-white/70">Fresh Brew</div>
              </div>
            </div>
          </div>

          {/* Right Content - Floating Elements */}
          <div className="hidden lg:flex justify-center items-center relative">
            <div className="relative">
              {/* Floating coffee cup */}

              {/* Floating particles */}
              <div className="absolute -top-8 -right-8 w-4 h-4 bg-amber-400/60 rounded-full animate-pulse"></div>
              <div className="absolute top-1/4 -left-8 w-3 h-3 bg-orange-400/60 rounded-full animate-pulse delay-1000"></div>
              <div className="absolute -bottom-8 right-1/4 w-2 h-2 bg-yellow-400/60 rounded-full animate-pulse delay-2000"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Modern Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center space-y-2">
          <span className="text-xs text-white/60 font-medium tracking-wider">SCROLL</span>
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
