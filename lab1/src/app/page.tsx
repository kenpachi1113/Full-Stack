import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center" style={{ background: "var(--color-bg)" }}>
      <div className="text-center max-w-2xl px-6">
        <div className="mb-6 text-7xl">🚀</div>
        <h1 className="text-5xl font-black mb-4" style={{ color: "var(--color-text)" }}>
          Welcome to{" "}
          <span style={{ color: "var(--color-primary)" }}>NextApp</span>
        </h1>
        <p className="text-lg mb-10" style={{ color: "var(--color-text-muted)" }}>
          A modern Next.js 14 application with App Router, TypeScript, and TailwindCSS.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/articles"
            className="px-8 py-3 rounded-xl font-semibold text-white transition-all"
            style={{ background: "var(--color-primary)" }}
          >
            Browse Articles
          </Link>
          <Link
            href="/profile/settings"
            className="px-8 py-3 rounded-xl font-semibold transition-all border"
            style={{ borderColor: "var(--color-border)", color: "var(--color-text)" }}
          >
            My Profile
          </Link>
        </div>
      </div>
    </main>
  );
}
