import Navbar from "@/components/Navbar";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="page-wrapper">
      <aside className="sidebar">
        <Navbar />
      </aside>
      <main className="main-content">{children}</main>
    </div>
  );
}
