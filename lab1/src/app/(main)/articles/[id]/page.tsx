import Link from "next/link";

interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

interface Comment {
  id: number;
  name: string;
  email: string;
  body: string;
}

async function getPost(id: string): Promise<Post> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  return res.json();
}

async function getComments(id: string): Promise<Comment[]> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`);
  return res.json();
}

export async function generateStaticParams() {
  return Array.from({ length: 10 }, (_, i) => ({ id: String(i + 1) }));
}

export default async function ArticlePage({ params }: { params: { id: string } }) {
  const [post, comments] = await Promise.all([getPost(params.id), getComments(params.id)]);

  return (
    <div className="max-w-3xl">
      <Link
        href="/articles"
        className="inline-flex items-center gap-2 text-sm mb-6 hover:opacity-80 transition-opacity"
        style={{ color: "var(--color-primary)" }}
      >
        ← Back to Articles
      </Link>

      <div
        className="p-8 rounded-xl mb-6"
        style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border)" }}
      >
        <div className="flex items-center gap-3 mb-4">
          <span
            className="text-xs font-bold px-3 py-1 rounded-full"
            style={{ background: "rgba(14,165,233,0.15)", color: "var(--color-primary)" }}
          >
            Article #{post.id}
          </span>
          <span className="text-xs" style={{ color: "var(--color-text-muted)" }}>
            By User {post.userId}
          </span>
        </div>
        <h1 className="text-2xl font-bold mb-4 capitalize" style={{ color: "var(--color-text)" }}>
          {post.title}
        </h1>
        <p className="leading-relaxed" style={{ color: "var(--color-text-muted)" }}>
          {post.body}
        </p>
      </div>

      <h2 className="text-xl font-bold mb-4" style={{ color: "var(--color-text)" }}>
        💬 Comments ({comments.length})
      </h2>
      <div className="flex flex-col gap-4">
        {comments.map((comment) => (
          <div
            key={comment.id}
            className="p-5 rounded-xl"
            style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border)" }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>
                {comment.name}
              </span>
              <span className="text-xs" style={{ color: "var(--color-primary)" }}>
                {comment.email}
              </span>
            </div>
            <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
              {comment.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
