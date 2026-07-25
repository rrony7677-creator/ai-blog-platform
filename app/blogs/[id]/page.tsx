import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";
import User from "@/models/User"; // eslint-disable-line @typescript-eslint/no-unused-vars
import Image from "next/image";
import { notFound } from "next/navigation";
import { Calendar, Eye } from "lucide-react";
import ReviewSection from "@/components/ReviewSection";
import BlogCard from "@/components/BlogCard";

export default async function BlogDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  await connectDB();
  const blog = await Blog.findByIdAndUpdate(
    id,
    { $inc: { views: 1 } },
    { returnDocument: "after" }
  )
    .populate("author", "name photoURL")
    .lean();

  if (!blog) {
    notFound();
  }

  const related = await Blog.find({
    category: (blog as any).category,
    _id: { $ne: id },
  })
    .limit(3)
    .lean();

  const b = blog as any;
  const formattedDate = new Date(b.createdAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <span className="text-sm font-medium text-blue-600">{b.category}</span>
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">{b.title}</h1>

      <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
        <span>By {b.author?.name || "Unknown"}</span>
        <span className="flex items-center gap-1">
          <Calendar size={14} /> {formattedDate}
        </span>
        <span className="flex items-center gap-1">
          <Eye size={14} /> {b.views} views
        </span>
      </div>

      {/* Cover Image */}
      <div className="relative h-72 sm:h-96 w-full rounded-2xl overflow-hidden mb-8 bg-gray-100">
        <Image src={b.coverImage} alt={b.title} fill className="object-cover" />
      </div>

      {/* Overview */}
      <div className="prose max-w-none mb-8">
        <p className="text-gray-700 leading-relaxed">{b.shortDescription}</p>
      </div>

      {/* Additional images if any */}
      {b.images && b.images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
          {b.images.map((img: string, i: number) => (
            <div key={i} className="relative h-32 rounded-xl overflow-hidden bg-gray-100">
              <Image src={img} alt={`${b.title} ${i + 1}`} fill className="object-cover" />
            </div>
          ))}
        </div>
      )}

      {/* Full Content */}
      <div className="prose max-w-none mb-10">
        <h2 className="text-xl font-bold text-gray-900 mb-3">Full Story</h2>
        <p className="text-gray-700 leading-relaxed whitespace-pre-line">{b.content}</p>
      </div>

      {/* Tags */}
      {b.tags && b.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-10">
          {b.tags.map((tag: string) => (
            <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Reviews */}
      <ReviewSection blogId={id} />

      {/* Related Blogs */}
      {related.length > 0 && (
        <div className="mt-14">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Related Blogs</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related.map((r: any) => (
              <BlogCard
                key={r._id.toString()}
                id={r._id.toString()}
                title={r.title}
                shortDescription={r.shortDescription}
                category={r.category}
                coverImage={r.coverImage}
                createdAt={r.createdAt.toString()}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}