"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function EditArticlePage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/articles/${params.id}`)
      .then((r) => r.json())
      .then((data) => {
        setTitle(data.title);
        setBody(data.body);
        setFetching(false);
      });
  }, [params.id]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch(`/api/articles/${params.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, body }),
    });

    if (res.ok) {
      router.push("/articles");
    } else {
      const data = await res.json();
      setError(data.error || "Something went wrong");
      setLoading(false);
    }
  }

  if (fetching) {
    return (
      <div className="max-w-2xl">
        <div className="h-8 rounded mb-8 w-1/3 animate-pulse" style={{ background: "var(--color-bg-card)" }} />
        <div className="p-8 rounded-xl animate-pulse" style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border)" }}>
          <div className="h-4 rounded mb-4" style={{ background: "var(--color-bg-hover)" }} />
          <div className="h-10 rounded mb-6" style={{ background: "var(--color-bg-hover)" }} />
          <div className="h-4 rounded mb-4" style={{ background: "var(--color-bg-hover)" }} />
          <div className="h-32 rounded" style={{ background: "var(--color-bg-hover)" }} />
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--color-text)" }}>
        ✏️ Edit Article #{params.id}
      </h1>
      <p className="mb-8" style={{ color: "var(--color-text-muted)" }}>
        Update the article content below.
      </p>

      <div className="max-w-2xl p-8 rounded-xl" style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border)" }}>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {error && (
            <div className="p-3 rounded-lg text-sm text-red-400" style={{ background: "rgba(239,68,68,0.1)" }}>
              {error}
            </div>
          )}
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: "var(--color-text)" }}>Title</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required
              className="w-full px-4 py-3 rounded-lg outline-none text-sm"
              style={{ background: "var(--color-bg)", border: "1px solid var(--color-border)", color: "var(--color-text)" }}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: "var(--color-text)" }}>Content</label>
            <textarea rows={8} value={body} onChange={(e) => setBody(e.target.value)} required
              className="w-full px-4 py-3 rounded-lg outline-none text-sm resize-none"
              style={{ background: "var(--color-bg)", border: "1px solid var(--color-border)", color: "var(--color-text)" }}
            />
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={() => router.back()}
              className="flex-1 py-3 rounded-lg font-semibold transition-all"
              style={{ background: "var(--color-bg-hover)", color: "var(--color-text)" }}
            >
              Cancel
            </button>
            <button type="submit" disabled={loading}
              className="flex-1 py-3 rounded-lg font-semibold text-white transition-all disabled:opacity-50"
              style={{ background: "var(--color-primary)" }}
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
