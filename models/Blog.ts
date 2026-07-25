import mongoose, { Schema, models, model } from "mongoose";

export interface IBlog {
  title: string;
  slug: string;
  shortDescription: string;
  content: string;
  category: string;
  tags: string[];
  coverImage: string;
  images?: string[];
  author: mongoose.Types.ObjectId;
  views: number;
  createdAt?: Date;
}

const blogSchema = new Schema<IBlog>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true },
    shortDescription: { type: String, required: true },
    content: { type: String, required: true },
    category: { type: String, required: true },
    tags: [{ type: String }],
    coverImage: { type: String, required: true },
    images: [{ type: String }],
    author: { type: Schema.Types.ObjectId, ref: "User", required: true },
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default models.Blog || model<IBlog>("Blog", blogSchema);