import { getPostsByTag, getAllTags } from "@/lib/posts";
import PostCard from "@/components/PostCard";
import Link from "next/link";
import type { Metadata } from "next";

interface TagPageProps {
  params: {
    tag: string;
  };
}

export async function generateMetadata({
  params,
}: TagPageProps): Promise<Metadata> {
  const tag = decodeURIComponent(params.tag);

  return {
    title: `Posts sobre ${tag} - Blog CMS`,
    description: `Explore todos os artigos relacionados a ${tag}`,
  };
}

export async function generateStaticParams() {
  const tags = getAllTags();

  return tags.map((tag) => ({
    tag: tag.toLowerCase(),
  }));
}

export default function TagPage({ params }: TagPageProps) {
  const tag = decodeURIComponent(params.tag);
  const posts = getPostsByTag(tag);
  const allTags = getAllTags();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm">
          <Link
            href="/"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            Home
          </Link>
          <span className="mx-2 text-gray-400 dark:text-gray-500">/</span>
          <span className="text-gray-600 dark:text-gray-300">Tag: {tag}</span>
        </nav>

        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 capitalize">
          Posts sobre: {tag}
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mb-8">
          {posts.length}{" "}
          {posts.length === 1 ? "artigo encontrado" : "artigos encontrados"}
        </p>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Nenhum post encontrado com esta tag.
            </p>
          </div>
        )}

        {/* Todas as Tags */}
        <section className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Todas as Tags
          </h2>
          <div className="flex flex-wrap gap-3">
            {allTags.map((t) => (
              <Link
                key={t}
                href={`/tag/${t.toLowerCase()}`}
                className={`px-4 py-2 rounded-full transition-colors ${
                  t.toLowerCase() === tag.toLowerCase()
                    ? "bg-blue-600 dark:bg-blue-500 text-white"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                {t}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
