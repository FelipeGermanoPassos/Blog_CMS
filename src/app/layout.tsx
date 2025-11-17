import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ThemeToggle from "@/components/ThemeToggle";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Blog CMS - Artigos e Tutoriais",
  description: "Um blog moderno com Next.js, Markdown e SSG",
  keywords: ["blog", "tutoriais", "artigos", "tecnologia"],
  authors: [{ name: "Blog CMS" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://seu-dominio.com",
    siteName: "Blog CMS",
    title: "Blog CMS - Artigos e Tutoriais",
    description: "Um blog moderno com Next.js, Markdown e SSG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog CMS - Artigos e Tutoriais",
    description: "Um blog moderno com Next.js, Markdown e SSG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <header className="bg-gray-900 dark:bg-gray-950 text-white shadow-lg transition-colors">
          <div className="container mx-auto px-4 py-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold">
                  <a href="/">Blog CMS</a>
                </h1>
                <p className="text-gray-300 mt-2">
                  Artigos e tutoriais sobre tecnologia
                </p>
              </div>
              <ThemeToggle />
            </div>
          </div>
        </header>
        <main className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
          {children}
        </main>
        <footer className="bg-gray-900 dark:bg-gray-950 text-white mt-20 transition-colors">
          <div className="container mx-auto px-4 py-8 text-center">
            <p>
              &copy; {new Date().getFullYear()} Blog CMS. Todos os direitos
              reservados.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
