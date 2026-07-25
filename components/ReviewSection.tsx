"use client";

import { useState, useEffect } from "react";
import { Star } from "lucide-react";
import toast from "react-hot-toast";

interface Review {
  _id: string;
  rating: number;
  comment: string;
  user: { name: string };
  createdAt: string;
}

export default function ReviewSection({ blogId }: { blogId: string }) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchReviews();
  }, []);

  async function fetchReviews() {
    const res = await fetch(`/api/comments?blogId=${blogId}`);
    const data = await res.json();
    if (data.success) setReviews(data.comments);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!comment.trim()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ blogId, rating, comment }),
      });
      const data = await res.json();

      if (data.success) {
        toast.success("Review posted!");
        setComment("");
        setRating(5);
        fetchReviews();
      } else {
        toast.error(data.message || "Failed to post review");
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mt-12">
      <h2 className="text-xl font-bold text-gray-900 mb-6">
        Reviews ({reviews.length})
      </h2>

      <form onSubmit={handleSubmit} className="border border-gray-100 rounded-2xl p-5 mb-8">
        <div className="flex items-center gap-1 mb-3">
          {[1, 2, 3, 4, 5].map((star) => (
            <button key={star} type="button" onClick={() => setRating(star)}>
              <Star
                size={22}
                className={star <= rating ? "fill-amber-400 text-amber-400" : "text-gray-300"}
              />
            </button>
          ))}
        </div>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your thoughts about this blog..."
          rows={3}
          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
        />
        <button
          type="submit"
          disabled={submitting}
          className="bg-blue-600 text-white px-5 py-2 rounded-xl text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
        >
          {submitting ? "Posting..." : "Post Review"}
        </button>
      </form>

      <div className="space-y-5">
        {reviews.length === 0 ? (
          <p className="text-gray-500 text-sm">No reviews yet. Be the first to review!</p>
        ) : (
          reviews.map((r) => (
            <div key={r._id} className="border-b border-gray-100 pb-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium text-gray-900 text-sm">{r.user?.name}</span>
                <div className="flex">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
              <p className="text-sm text-gray-600">{r.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}