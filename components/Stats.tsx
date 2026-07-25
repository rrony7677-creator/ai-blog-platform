import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";
import User from "@/models/User";
import { BLOG_CATEGORIES } from "@/lib/constants";

export default async function Stats() {
  await connectDB();
  const [blogCount, writerCount] = await Promise.all([
    Blog.countDocuments(),
    User.countDocuments(),
  ]);

  const stats = [
    { label: "Blogs Published", value: blogCount },
    { label: "Active Writers", value: writerCount },
    { label: "Travel Categories", value: BLOG_CATEGORIES.length },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-blue-600 rounded-3xl p-10 text-white">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="text-4xl font-bold mb-1">{s.value}</div>
            <div className="text-sm text-blue-100">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}