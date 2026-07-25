"use client";

import { useEffect, useState } from "react";
import BlogCard from "@/components/BlogCard";
import { Sparkles } from "lucide-react";

interface Blog {
  _id: string;
  title: string;
  shortDescription: string;
  category: string;
  coverImage: string;
  createdAt: string;
}

export default function RecommendedBlogs() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecommendations();
  }, []);

  async function fetchRecommendations() {
    try {
      const res = await fetch("/api/recommendations");
      const data = await res.json();
      if (data.success) setBlogs(data.recommendations || []);
    } finally {
      setLoading(false);
    }
  }

  if (loading || blogs.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex items-center gap-2 mb-8">
        <Sparkles className="text-blue-600" size={22} />
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Recommended For You</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogs.map((blog) => (
          <BlogCard
            key={blog._id}
            id={blog._id}
            title={blog.title}
            shortDescription={blog.shortDescription}
            category={blog.category}
            coverImage={blog.coverImage}
            createdAt={blog.createdAt}
          />
        ))}
      </div>
    </section>
  );
}