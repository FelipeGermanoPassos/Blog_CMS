import Link from "next/link";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath?: string;
}

export default function Pagination({
  currentPage,
  totalPages,
  basePath = "",
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  // Mostra até 5 páginas por vez
  let visiblePages = pages;
  if (totalPages > 5) {
    if (currentPage <= 3) {
      visiblePages = pages.slice(0, 5);
    } else if (currentPage >= totalPages - 2) {
      visiblePages = pages.slice(totalPages - 5);
    } else {
      visiblePages = pages.slice(currentPage - 3, currentPage + 2);
    }
  }

  return (
    <nav
      className="flex justify-center items-center gap-2 mt-12"
      aria-label="Paginação"
    >
      {/* Botão Anterior */}
      {currentPage > 1 ? (
        <Link
          href={
            currentPage === 2
              ? basePath || "/"
              : `${basePath}/page/${currentPage - 1}`
          }
          className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
        >
          ← Anterior
        </Link>
      ) : (
        <span className="px-4 py-2 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md text-gray-400 dark:text-gray-500 cursor-not-allowed">
          ← Anterior
        </span>
      )}

      {/* Números das páginas */}
      <div className="flex gap-2">
        {visiblePages[0] > 1 && (
          <>
            <Link
              href={basePath || "/"}
              className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-md hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              1
            </Link>
            {visiblePages[0] > 2 && (
              <span className="px-2 py-2 dark:text-gray-400">...</span>
            )}
          </>
        )}

        {visiblePages.map((page) => (
          <Link
            key={page}
            href={page === 1 ? basePath || "/" : `${basePath}/page/${page}`}
            className={`px-4 py-2 border rounded-md transition-colors ${
              page === currentPage
                ? "bg-blue-600 dark:bg-blue-500 text-white border-blue-600 dark:border-blue-500"
                : "bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700"
            }`}
          >
            {page}
          </Link>
        ))}

        {visiblePages[visiblePages.length - 1] < totalPages && (
          <>
            {visiblePages[visiblePages.length - 1] < totalPages - 1 && (
              <span className="px-2 py-2 dark:text-gray-400">...</span>
            )}
            <Link
              href={`${basePath}/page/${totalPages}`}
              className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-md hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              {totalPages}
            </Link>
          </>
        )}
      </div>

      {/* Botão Próximo */}
      {currentPage < totalPages ? (
        <Link
          href={`${basePath}/page/${currentPage + 1}`}
          className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
        >
          Próximo →
        </Link>
      ) : (
        <span className="px-4 py-2 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md text-gray-400 dark:text-gray-500 cursor-not-allowed">
          Próximo →
        </span>
      )}
    </nav>
  );
}
