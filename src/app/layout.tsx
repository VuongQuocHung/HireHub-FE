import type { Metadata } from "next";
import "./globals.css";
import { Header } from "./components/header/Header";
import { Footer } from "./components/footer/Footer";
import { Toaster } from "sonner";
import { getSiteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: "ITJobs - Việc làm IT dành cho Developer",
    template: "%s | ITJobs",
  },
  description:
    "Tìm kiếm việc làm IT, khám phá nhà tuyển dụng và ứng tuyển công việc phù hợp tại ITJobs.",
  applicationName: "ITJobs",
  keywords: [
    "việc làm IT",
    "tuyển dụng IT",
    "việc làm developer",
    "ITJobs",
  ],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "ITJobs",
    title: "ITJobs - Việc làm IT dành cho Developer",
    description:
      "Tìm kiếm việc làm IT, khám phá nhà tuyển dụng và ứng tuyển công việc phù hợp tại ITJobs.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ITJobs - Việc làm IT dành cho Developer",
    description:
      "Tìm kiếm việc làm IT, khám phá nhà tuyển dụng và ứng tuyển công việc phù hợp tại ITJobs.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body>
        <Header />
        {children}
        <Footer />
        <Toaster position="top-right" expand={true} richColors closeButton />
      </body>
    </html>
  );
}
