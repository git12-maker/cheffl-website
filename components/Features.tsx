"use client";

const features = [
  {
    icon: "🤖",
    title: "AI Recipe Generation",
    description: "Transform your ingredients into delicious recipes with GPT-4 powered AI. Just list what you have, and get personalized recipe suggestions.",
  },
  {
    icon: "📸",
    title: "Food Scanning",
    description: "Scan food items with your camera. Our AI recognizes ingredients and helps you create recipes from what you have available.",
  },
  {
    icon: "💾",
    title: "Save Favorites",
    description: "Save your favorite recipes and access them anytime. Build your personal recipe collection with ease.",
  },
  {
    icon: "🎨",
    title: "Premium Design",
    description: "Enjoy a beautiful, minimalist interface inspired by Spotify and Apple. Dark mode support included.",
  },
  {
    icon: "🔐",
    title: "Secure & Private",
    description: "Your data is safe with secure authentication. Sign in with email, Google, or Apple.",
  },
  {
    icon: "⭐",
    title: "Premium Features",
    description: "Unlock advanced features with our premium subscription. Get unlimited recipe generations and more.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 bg-surface">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Powerful Features
          </h2>
          <p className="text-xl text-on-surface/80 max-w-2xl mx-auto">
            Everything you need to create amazing recipes and discover new flavors
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 bg-background rounded-3xl border border-divider hover:border-[#1B4D3E]/30 transition-all duration-300 hover:shadow-lg hover:shadow-[#1B4D3E]/10 hover:-translate-y-1"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-on-surface/70 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
