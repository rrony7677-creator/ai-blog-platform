const steps = [
  { number: "01", title: "Create Account", desc: "Sign up with email or Google." },
  { number: "02", title: "Write or Use AI", desc: "Write your own content or use AI to generate drafts." },
  { number: "03", title: "Publish", desc: "Publish your blog with a single click and share it." },
  { number: "04", title: "Get Feedback", desc: "Receive reviews from your readers." },
];

export default function HowItWorks() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-10 text-center">
          How It Works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s) => (
            <div key={s.number} className="text-center">
              <div className="text-3xl font-bold text-blue-100 mb-2">{s.number}</div>
              <h3 className="font-semibold text-gray-900 mb-1">{s.title}</h3>
              <p className="text-sm text-gray-500">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}