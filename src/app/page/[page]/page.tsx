import { getPaginatedPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";
import Pagination from "@/components/Pagination";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Artigos - Blog CMS",
  description: "Navegue por todos os artigos do blog",
};

interface PageProps {
  params: {
    page: string;
  };
}

export async function generateStaticParams() {
  const { totalPages } = getPaginatedPosts(1, 6);

  return Array.from({ length: totalPages }, (_, i) => ({
    page: String(i + 1),
  }));
}

export default function PaginatedPage({ params }: PageProps) {
  const page = parseInt(params.page) || 1;
  const { posts, currentPage, totalPages } = getPaginatedPosts(page, 6);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Todos os Artigos - Página {currentPage}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          basePath=""
        />
      </div>
    </div>
  );
}
