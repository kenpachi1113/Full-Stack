import type { Metadata } from "next";
import "../styles/globals.css";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  title: "NextApp — Lab 1",
  description: "Next.js Laboratory Work #1",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
