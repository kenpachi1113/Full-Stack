interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

async function getPost(id: number): Promise<Post> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    cache: "no-store",
  });
  return res.json();
}

export default async function FavoriteArticle({ id }: { id: number }) {
  const post = await getPost(id);

  return (
    <div
      className="p-6 rounded-xl"
      style={{
        background: "var(--color-bg-card)",
        border: "1px solid var(--color-border)",
        boxShadow: "var(--shadow-card)",
      }}
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="text-yellow-400 text-xl">⭐</span>
        <span
          className="text-xs font-bold px-2 py-1 rounded-full"
          style={{ background: "rgba(217,70,239,0.15)", color: "var(--color-accent)" }}
        >
          #{post.id}
        </span>
      </div>
      <h2 className="font-bold text-base mb-2 capitalize" style={{ color: "var(--color-text)" }}>
        {post.title}
      </h2>
      <p className="text-sm line-clamp-4" style={{ color: "var(--color-text-muted)" }}>
        {post.body}
      </p>
      <div className="mt-4 text-xs" style={{ color: "var(--color-text-muted)" }}>
        By User {post.userId}
      </div>
    </div>
  );
}
