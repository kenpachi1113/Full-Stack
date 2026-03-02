"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

const articleLinks = [
  { href: "/articles", label: "📋 All Articles" },
  { href: "/articles/favorite", label: "⭐ Favorite" },
  { href: "/articles/create", label: "✏️ Create" },
];

export default function ArticlesNav() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav}>
      <span className={styles.navTitle}>Articles</span>
      {articleLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`${styles.navLink} ${pathname === link.href ? styles.navLinkActive : ""}`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
