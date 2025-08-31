// app/layout.tsx
import React from "react";
import './globals.css'; // adjust/remove if your repo has a different setup

export const metadata = {
  title: "PromptGPT",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
