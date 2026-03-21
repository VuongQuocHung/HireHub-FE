import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Project 3",
  description: "Project 3: Xây dựng giao diện website tuyển dụng IT",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
