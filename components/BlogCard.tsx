import Link from "next/link";
import Image from "next/image";

interface BlogCardProps {
  id: string;
  title: string;
  shortDescription: string;
  category: string;
  coverImage: string;
  createdAt: string;
}

export default function BlogCard({
  id,
  title,
  shortDescription,
  category,
  coverImage,
  createdAt,
}: BlogCardProps) {
  const formattedDate = new Date(createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <Link
      href={`/blogs/${id}`}
      className="flex flex-col border border-gray-100 rounded-2xl overflow-hidden hover:shadow-md transition bg-white h-full"
    >
      <div className="relative h-40 w-full bg-gray-100">
        <Image src={coverImage} alt={title} fill className="object-cover" />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs font-medium text-blue-600">{category}</span>
        <h3 className="font-semibold text-gray-900 mt-1 line-clamp-2">{title}</h3>
        <p className="text-sm text-gray-500 mt-1 line-clamp-2 flex-1">{shortDescription}</p>
        <span className="text-xs text-gray-400 mt-3">{formattedDate}</span>
      </div>
    </Link>
  );
}