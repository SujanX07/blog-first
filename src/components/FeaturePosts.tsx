import Link from "next/link";
import { posts } from "@/data/post";

export default function FeaturedPosts() {
  const featured = posts.slice(0, 6);

  return (
    <section id="featured" className="px-6 lg:px-20 mt-28 mx-auto">
      <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-12 ">
        Featured Stories
      </h2>

      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group relative "
          >
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-72  rounded-2xl object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className=" bg-gradient-to-t from-black/70 to-transparent">
              <p className=" hidden  font-semibold text-sm">
                {post.category.name}
              </p>
              <h3 className=" hidden mt-2 text-white font-bold text-xl lg:text-2xl line-clamp-2">
                {post.title}
              </h3>
              <p className=" hidden mt-1 text-gray-300 text-sm line-clamp-3">
                {post.desc}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
