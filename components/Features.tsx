import { Sparkles, MessageCircle, TrendingUp, ShieldCheck } from "lucide-react";

const features = [
  { icon: Sparkles, title: "AI Content Generator", desc: "Give me some content!" },
  { icon: MessageCircle, title: "AI Chat Assistant", desc: "Ask me anything!" },
  { icon: TrendingUp, title: "Smart Recommendations", desc: "Get personalized blog suggestions." },
  { icon: ShieldCheck, title: "Secure & Reliable", desc: "Enjoy safe and reliable authentication." },
];

export default function Features() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-10 text-center">
        Why Write With InkMind
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f) => (
          <div key={f.title} className="p-6 rounded-2xl border border-gray-100 bg-white">
            <f.icon className="text-blue-600 mb-3" size={28} />
            <h3 className="font-semibold text-gray-900 mb-1">{f.title}</h3>
            <p className="text-sm text-gray-500">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}