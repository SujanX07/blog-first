import Link from "next/link";
import { posts } from "@/data/post";

export default function CategoryList() {

  const categories = Array.from(
    new Map(posts.map((p) => [p.category.slug, p.category])).values()
  );

  return (
    <section className="px-6 lg:px-20 mt-28 max-w-7xl ">
      <h2 className="text-4xl font-extrabold text-white mb-8 ">
        Categories
      </h2>

      <div className="flex flex-wrap gap-4">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/category/${category.slug}`}
            className="px-5 py-3 rounded-full bg-rose-900  text-white font-semibold"
          >
            {category.name}
          </Link>
        ))}
      </div>
    </section>
  );
}
