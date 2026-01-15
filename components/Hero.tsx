"use client";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1B4D3E]/5 via-background to-[#D4A574]/5" />
      
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="text-center space-y-8">
          {/* Logo/Brand */}
          <div className="space-y-4">
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-foreground">
              Cheffl
            </h1>
            <p className="text-xl sm:text-2xl lg:text-3xl text-on-surface font-light tracking-tight">
              Premium AI Recipe Generation
            </p>
          </div>

          {/* Tagline */}
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-on-surface/80 leading-relaxed">
            Transform your ingredients into delicious recipes with the power of AI.
            Scan food, discover flavors, and create culinary masterpieces.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              href="#download"
              className="group relative px-8 py-4 bg-[#1B4D3E] text-white rounded-full font-medium text-lg transition-all duration-300 hover:bg-[#153A2E] hover:scale-105 hover:shadow-lg hover:shadow-[#1B4D3E]/30"
            >
              Download App
              <span className="absolute inset-0 rounded-full bg-[#1B4D3E] opacity-0 group-hover:opacity-20 blur-xl transition-opacity" />
            </a>
            <a
              href="#features"
              className="px-8 py-4 border-2 border-[#1B4D3E] text-[#1B4D3E] rounded-full font-medium text-lg transition-all duration-300 hover:bg-[#1B4D3E] hover:text-white hover:scale-105"
            >
              Learn More
            </a>
          </div>

          {/* App Preview Placeholder */}
          <div className="pt-12 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="aspect-[9/19] bg-gradient-to-br from-[#1B4D3E] to-[#2A6B5A] rounded-[2.5rem] p-2 shadow-2xl">
                <div className="w-full h-full bg-surface rounded-[2rem] flex items-center justify-center">
                  <div className="text-center space-y-4 p-8">
                    <div className="w-24 h-24 mx-auto bg-[#1B4D3E] rounded-3xl flex items-center justify-center">
                      <span className="text-4xl">🍳</span>
                    </div>
                    <p className="text-on-surface/60 text-sm">App Preview</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-on-surface/40"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
