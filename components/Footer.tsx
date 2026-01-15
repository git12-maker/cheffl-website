"use client";

export default function Footer() {
  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-divider bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-foreground mb-2">Cheffl</h3>
            <p className="text-sm text-on-surface/60">
              Premium AI Recipe Generation
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <a
              href="#features"
              className="text-on-surface/70 hover:text-[#1B4D3E] transition-colors"
            >
              Features
            </a>
            <a
              href="#download"
              className="text-on-surface/70 hover:text-[#1B4D3E] transition-colors"
            >
              Download
            </a>
            <a
              href="mailto:support@cheffl.app"
              className="text-on-surface/70 hover:text-[#1B4D3E] transition-colors"
            >
              Support
            </a>
          </nav>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-sm text-on-surface/60">
              © {new Date().getFullYear()} Cheffl. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
