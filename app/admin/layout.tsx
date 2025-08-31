// app/admin/layout.tsx
import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Admin — PromptGPT",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section style={{ display: "flex", minHeight: "100vh" }}>
      <aside style={{ width: 240, padding: 20, borderRight: "1px solid #eaeaea" }}>
        <h2>Admin</h2>
        <nav>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li><Link href="/admin">Dashboard</Link></li>
            <li><Link href="/admin/settings">Settings</Link></li>
          </ul>
        </nav>
      </aside>
      <main style={{ flex: 1, padding: 24 }}>{children}</main>
    </section>
  );
}
