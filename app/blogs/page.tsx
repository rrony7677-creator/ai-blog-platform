"use client";

import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { BLOG_CATEGORIES } from "@/lib/constants";
import BlogCard from "@/components/BlogCard";
import RecommendedBlogs from "@/components/RecommendedBlogs";

async function fetchBlogs(search: string, category: string) {
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (category) params.set("category", category);

  const res = await fetch(`/api/blogs?${params.toString()}`);
  const data = await res.json();
  return data.blogs || [];
}

export default function BlogsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(timer);
  }, [search]);

  const { data: blogs = [], isLoading } = useQuery({
    queryKey: ["blogs", debouncedSearch, category],
    queryFn: () => fetchBlogs(debouncedSearch, category),
  });

  return (
    <div>
      <RecommendedBlogs />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Explore Travel Blogs</h1>

      <div className="flex flex-col sm:flex-row gap-4 mb-10">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search blogs by title or description..."
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Categories</option>
          {BLOG_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {isLoading ? (
        <p className="text-gray-500 text-center py-10">Loading...</p>
      ) : blogs.length === 0 ? (
        <p className="text-gray-500 text-center py-10">
          No blogs found. Try adjusting your search or filter criteria.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {blogs.map((blog: any) => (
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
      )}
    </div>
    </div>
  );
}