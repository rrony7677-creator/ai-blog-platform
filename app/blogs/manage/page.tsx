"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import toast from "react-hot-toast";
import { Eye, Trash2 } from "lucide-react";

interface Blog {
  _id: string;
  title: string;
  category: string;
  coverImage: string;
  views: number;
  createdAt: string;
}

export default function ManageBlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogs();
  }, []);

  async function fetchBlogs() {
    try {
      const res = await fetch("/api/blogs/manage");
      const data = await res.json();
      if (data.success) setBlogs(data.blogs);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this blog?")) return;

    try {
      const res = await fetch(`/api/blogs/${id}/delete`, { method: "DELETE" });
      const data = await res.json();

      if (data.success) {
        toast.success("Blog deleted");
        setBlogs((prev) => prev.filter((b) => b._id !== id));
      } else {
        toast.error(data.message || "Failed to delete");
      }
    } catch (error) {
      toast.error("Something went wrong");
    }
  }

  if (loading) {
    return <p className="text-center py-20 text-gray-500">Loading your blogs...</p>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900">My Blogs</h1>
        <Link
          href="/blogs/add"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
        >
          + Write New Blog
        </Link>
      </div>

      {blogs.length === 0 ? (
        <p className="text-gray-500 text-center py-20">
          You have not written any blogs yet.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-gray-200 text-left text-sm text-gray-500">
                <th className="pb-3 pr-4">Blog</th>
                <th className="pb-3 pr-4">Category</th>
                <th className="pb-3 pr-4">Views</th>
                <th className="pb-3 pr-4">Date</th>
                <th className="pb-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {blogs.map((blog) => (
                <tr key={blog._id} className="border-b border-gray-100">
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                        <Image src={blog.coverImage} alt={blog.title} fill className="object-cover" />
                      </div>
                      <span className="font-medium text-gray-900 line-clamp-2 text-sm">
                        {blog.title}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-sm text-gray-600">{blog.category}</td>
                  <td className="py-3 pr-4 text-sm text-gray-600">{blog.views}</td>
                  <td className="py-3 pr-4 text-sm text-gray-600">
                    {new Date(blog.createdAt).toLocaleDateString("en-US")}
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <Link href={`/blogs/${blog._id}`} className="text-blue-600 hover:text-blue-700">
                        <Eye size={18} />
                      </Link>
                      <button
                        onClick={() => handleDelete(blog._id)}
                        className="text-red-500 hover:text-red-600"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}