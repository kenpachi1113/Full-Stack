"use client";
import { useState } from "react";
import useSWR from "swr";
import Link from "next/link";

interface Article {
  id: number;
  title: string;
  body: string;
  published: boolean;
  createdAt: string;
}

const fetcher = (url: string) => fetch(url).then((r) => r.json());

function ArticleSkeleton() {
  return (
    <div className="p-5 rounded-xl animate-pulse" style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border)" }}>
      <div className="h-3 rounded mb-3 w-1/4" style={{ background: "var(--color-bg-hover)" }} />
      <div className="h-4 rounded mb-2" style={{ background: "var(--color-bg-hover)" }} />
      <div className="h-3 rounded mb-1" style={{ background: "var(--color-bg-hover)" }} />
      <div className="h-3 rounded w-3/4" style={{ background: "var(--color-bg-hover)" }} />
    </div>
  );
}

export default function ArticlesPage() {
  const { data: articles, error, isLoading, mutate } = useSWR<Article[]>("/api/articles", fetcher);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  async function handleDelete(id: number) {
    if (!confirm("Delete this article?")) return;
    setDeletingId(id);
    await fetch(`/api/articles/${id}`, { method: "DELETE" });
    mutate();
    setDeletingId(null);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold" style={{ color: "var(--color-text)" }}>
            All Articles
          </h1>
          <p className="mt-1" style={{ color: "var(--color-text-muted)" }}>
            {articles ? `${articles.length} articles in database` : "Loading..."}
          </p>
        </div>
        <Link
          href="/articles/create"
          className="px-5 py-2.5 rounded-lg font-semibold text-sm text-white"
          style={{ background: "var(--color-primary)" }}
        >
          + New Article
        </Link>
      </div>

      {error && (
        <div className="p-4 rounded-xl mb-6 text-red-400" style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)" }}>
          Failed to load articles. Is the database connected?
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => <ArticleSkeleton key={i} />)
          : articles?.map((article) => (
              <div
                key={article.id}
                className="p-5 rounded-xl flex flex-col gap-3"
                style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border)" }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: "rgba(14,165,233,0.15)", color: "var(--color-primary)" }}>
                    #{article.id}
                  </span>
                  <span className="text-xs" style={{ color: "var(--color-text-muted)" }}>
                    {new Date(article.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <h2 className="font-semibold text-sm line-clamp-2" style={{ color: "var(--color-text)" }}>
                  {article.title}
                </h2>
                <p className="text-xs line-clamp-3 flex-1" style={{ color: "var(--color-text-muted)" }}>
                  {article.body}
                </p>
                <div className="flex gap-2 pt-2">
                  <Link
                    href={`/articles/${article.id}/edit`}
                    className="flex-1 text-center text-xs py-1.5 rounded-lg font-medium"
                    style={{ background: "rgba(14,165,233,0.12)", color: "var(--color-primary)" }}
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(article.id)}
                    disabled={deletingId === article.id}
                    className="flex-1 text-xs py-1.5 rounded-lg font-medium"
                    style={{ background: "rgba(239,68,68,0.1)", color: "#ef4444" }}
                  >
                    {deletingId === article.id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            ))}
      </div>
    </div>
  );
}
