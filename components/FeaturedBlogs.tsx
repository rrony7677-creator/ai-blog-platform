import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";
import Link from "next/link";
import BlogCard from "@/components/BlogCard";

export default async function FeaturedBlogs() {
  await connectDB();
  const blogs = await Blog.find().sort({ createdAt: -1 }).limit(4).lean();

  if (blogs.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Latest Travel Stories</h2>
        <Link href="/blogs" className="text-blue-600 text-sm font-medium hover:underline">
          View all →
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {blogs.map((blog: any) => (
          <BlogCard
            key={blog._id.toString()}
            id={blog._id.toString()}
            title={blog.title}
            shortDescription={blog.shortDescription}
            category={blog.category}
            coverImage={blog.coverImage}
            createdAt={blog.createdAt.toString()}
          />
        ))}
      </div>
    </section>
  );
}