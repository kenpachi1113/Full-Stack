import { Suspense } from "react";
import FavoriteArticle from "@/components/FavoriteArticle";

const FAVORITE_IDS = [3, 7, 15];

function ArticleSkeleton() {
  return (
    <div
      className="p-6 rounded-xl animate-pulse"
      style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border)" }}
    >
      <div className="flex gap-2 mb-3">
        <div className="h-4 w-4 rounded" style={{ background: "var(--color-bg-hover)" }} />
        <div className="h-4 w-16 rounded" style={{ background: "var(--color-bg-hover)" }} />
      </div>
      <div className="h-5 rounded mb-2" style={{ background: "var(--color-bg-hover)" }} />
      <div className="h-4 rounded mb-1" style={{ background: "var(--color-bg-hover)" }} />
      <div className="h-4 rounded mb-1 w-4/5" style={{ background: "var(--color-bg-hover)" }} />
      <div className="h-4 rounded w-2/3" style={{ background: "var(--color-bg-hover)" }} />
    </div>
  );
}

export default function FavoritePage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--color-text)" }}>
        ⭐ Favorite Articles
      </h1>
      <p className="mb-6" style={{ color: "var(--color-text-muted)" }}>
        Your handpicked articles — each loads independently.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {FAVORITE_IDS.map((id) => (
          <Suspense key={id} fallback={<ArticleSkeleton />}>
            <FavoriteArticle id={id} />
          </Suspense>
        ))}
      </div>
    </div>
  );
}
