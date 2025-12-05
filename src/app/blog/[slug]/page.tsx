
import { posts } from "@/data/post";

export default async function BlogDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <h1 className="text-center mt-20 text-white text-2xl">
        Post not found
      </h1>
    );
  }

  return (
    <section className="px-6 lg:px-20 mt-28 max-w-3xl mx-auto">
      <h1 className="text-4xl font-extrabold text-white mb-6">{post.title}</h1>
      <p className="text-purple-400 text-sm font-semibold mb-4">{post.category.name}</p>
      <img src={post.image} alt={post.title} className="w-full rounded-xl mb-8" />
      <p className="text-gray-300 text-lg leading-relaxed mb-6">{post.desc}</p>
      <div className="prose prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />
    </section>
  );
}
