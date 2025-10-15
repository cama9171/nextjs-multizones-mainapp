import React from "react";
import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="app-container">
          <aside className="sidebar">
            <h1>My Dashboard</h1>
            <nav>
              <Link href="/" className="nav-link">
                Home
              </Link>
              <Link href="/analytics" className="nav-link">
                Analytics
              </Link>
            </nav>
          </aside>
          <main className="content-area">{children}</main>
        </div>
      </body>
    </html>
  );
}
