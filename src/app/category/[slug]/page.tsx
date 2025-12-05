
import Link from "next/link";
import { posts } from "@/data/post";

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; 
  const categorySlug = slug.toLowerCase();

  const categoryPosts = posts.filter(
    (post) => post.category.slug.toLowerCase() === categorySlug
  );

  if (categoryPosts.length === 0) {
    return (
      <h1 className="text-center mt-20 text-white text-2xl">
        No posts found in this category
      </h1>
    );
  }

  return (
    <section className=" px-6 lg:px-20 mt-28 max-w-7xl mx-auto">
      <h1 className="text-4xl font-extrabold text-white mb-12">
        {categoryPosts[0].category.name} Posts
      </h1>

      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {categoryPosts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`}>
            <div className="group relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-3xl transition cursor-pointer">
              <img
                src={post.image}
                alt={post.title}
                className=" w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
              />

              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent">
                <p className=" hidden text-purple-400 uppercase font-semibold text-sm">
                  {post.category.name}
                </p>
                <h3 className=" hidden mt-2 text-white font-bold text-xl lg:text-2xl line-clamp-2">
                  {post.title}
                </h3>
                <p className=" hidden mt-1 text-gray-300 text-sm line-clamp-3">
                  {post.desc}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
