"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import styles from "./Navbar.module.css";

const mainLinks = [
  { href: "/articles", label: "📰 Articles" },
  { href: "/profile/settings", label: "⚙️ Settings" },
  { href: "/profile/security", label: "🔒 Security" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  return (
    <nav className={styles.nav}>
      <Link href="/" className={styles.logo}>
        Next<span className={styles.logoAccent}>App</span>
      </Link>

      {session?.user && (
        <div className="px-3 py-2 mb-2 rounded-lg" style={{ background: "rgba(14,165,233,0.1)", border: "1px solid rgba(14,165,233,0.2)" }}>
          {session.user.image && (
            <img src={session.user.image} alt="avatar" className="w-8 h-8 rounded-full mb-1" />
          )}
          <p className="text-xs font-semibold truncate" style={{ color: "var(--color-primary)" }}>
            {session.user.name || session.user.email}
          </p>
          <p className="text-xs truncate" style={{ color: "var(--color-text-muted)" }}>
            {session.user.email}
          </p>
        </div>
      )}

      <span className={styles.navTitle}>Navigation</span>
      {mainLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`${styles.navLink} ${pathname === link.href ? styles.navLinkActive : ""}`}
        >
          {link.label}
        </Link>
      ))}

      {session ? (
        <button
          onClick={() => signOut({ callbackUrl: "/auth/login" })}
          className={styles.navLink}
          style={{ background: "none", border: "none", cursor: "pointer", width: "100%", textAlign: "left" }}
        >
          🚪 Sign Out
        </button>
      ) : (
        <Link href="/auth/login" className={styles.navLink}>
          🔑 Sign In
        </Link>
      )}
    </nav>
  );
}
