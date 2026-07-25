const destinations = [
  { name: "Cox's Bazar, Bangladesh", tag: "Beach" },
  { name: "Sajek Valley, Bangladesh", tag: "Mountains" },
  { name: "Bali, Indonesia", tag: "Island" },
  { name: "Kathmandu, Nepal", tag: "Adventure" },
];

export default function PopularDestinations() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 text-center">
          Popular Destinations Among Writers
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {destinations.map((d) => (
            <div key={d.name} className="bg-white border border-gray-100 rounded-xl p-5 text-center">
              <span className="text-xs text-blue-600 font-medium">{d.tag}</span>
              <p className="font-semibold text-gray-900 mt-1 text-sm">{d.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}