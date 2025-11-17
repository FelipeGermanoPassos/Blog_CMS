import { getPaginatedPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";
import Pagination from "@/components/Pagination";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog CMS - Artigos e Tutoriais",
  description:
    "Explore nossos artigos sobre tecnologia, programação e desenvolvimento web",
};

export default function HomePage() {
  const { posts, currentPage, totalPages, totalPosts } = getPaginatedPosts(
    1,
    6
  );

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <section className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Bem-vindo ao Blog
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Descubra artigos, tutoriais e insights sobre tecnologia e
            desenvolvimento
          </p>
          <p className="text-gray-500 dark:text-gray-400 mt-4">
            {totalPosts}{" "}
            {totalPosts === 1 ? "artigo publicado" : "artigos publicados"}
          </p>
        </section>

        {/* Posts Grid */}
        {posts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>

            {/* Paginação */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              basePath=""
            />
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Nenhum post encontrado.
            </p>
            <p className="text-gray-500 dark:text-gray-400 mt-2">
              Adicione arquivos .md na pasta content/posts para começar.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
