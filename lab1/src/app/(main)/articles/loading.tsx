export default function Loading() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {Array.from({ length: 9 }).map((_, i) => (
        <div
          key={i}
          className="p-5 rounded-xl animate-pulse"
          style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border)" }}
        >
          <div className="h-4 rounded mb-3" style={{ background: "var(--color-bg-hover)", width: "60%" }} />
          <div className="h-3 rounded mb-2" style={{ background: "var(--color-bg-hover)" }} />
          <div className="h-3 rounded mb-2" style={{ background: "var(--color-bg-hover)", width: "80%" }} />
          <div className="h-3 rounded" style={{ background: "var(--color-bg-hover)", width: "50%" }} />
        </div>
      ))}
    </div>
  );
}
