"use client";

export default function DownloadSection() {
  return (
    <section id="download" className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
          Download Cheffl
        </h2>
        <p className="text-xl text-on-surface/80 mb-12 max-w-2xl mx-auto">
          Get started today and transform your cooking experience with AI-powered recipe generation
        </p>

        {/* Download Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          {/* App Store Button */}
          <a
            href="https://apps.apple.com/app/cheffl"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center w-56 h-16 bg-black text-white rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-black/20"
          >
            <div className="flex items-center gap-3 px-6">
              <svg
                className="w-8 h-8"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C1.79 15.25 2.51 7.59 10.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
              <div className="text-left">
                <div className="text-xs leading-tight">Download on the</div>
                <div className="text-lg font-semibold leading-tight">App Store</div>
              </div>
            </div>
          </a>

          {/* Google Play Button */}
          <a
            href="https://play.google.com/store/apps/details?id=com.example.cheffl"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center w-56 h-16 bg-black text-white rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-black/20"
          >
            <div className="flex items-center gap-3 px-6">
              <svg
                className="w-8 h-8"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
              </svg>
              <div className="text-left">
                <div className="text-xs leading-tight">Get it on</div>
                <div className="text-lg font-semibold leading-tight">Google Play</div>
              </div>
            </div>
          </a>
        </div>

        {/* Coming Soon Notice */}
        <p className="mt-8 text-sm text-on-surface/60">
          App coming soon to App Store and Google Play
        </p>
      </div>
    </section>
  );
}
