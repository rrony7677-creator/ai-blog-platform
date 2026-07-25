import Link from "next/link";
import { BLOG_CATEGORIES } from "@/lib/constants";
import { Compass } from "lucide-react";

export default function Categories() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 text-center">
          Explore by Category
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {BLOG_CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={`/blogs?category=${encodeURIComponent(cat)}`}
              className="flex flex-col items-center justify-center gap-2 bg-white border border-gray-100 rounded-xl p-6 hover:border-blue-300 hover:shadow-sm transition text-center"
            >
              <Compass className="text-blue-600" size={24} />
              <span className="text-sm font-medium text-gray-700">{cat}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}