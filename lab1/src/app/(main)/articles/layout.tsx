import ArticlesNav from "@/components/ArticlesNav";

export default function ArticlesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <div
        className="mb-6 p-4 rounded-xl flex gap-2 flex-wrap"
        style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border)" }}
      >
        <ArticlesNav />
      </div>
      {children}
    </div>
  );
}
