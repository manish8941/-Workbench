import type { Metadata } from "next";
import Link from "next/link";

import "./globals.css";

export const metadata: Metadata = {
  title: "Workbench RBAC",
  description: "Custom role and permission builder for Workbench.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="app-frame">
          <header className="topbar">
            <Link href="/" className="brand" aria-label="Workbench RBAC home">
              <span className="brand-mark">W</span>
              <span>
                <strong>Workbench</strong>
                <small>Role administration</small>
              </span>
            </Link>
            <nav aria-label="Primary navigation">
              <Link href="/roles">Roles</Link>
              <Link href="/users">Users</Link>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
