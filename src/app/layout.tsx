import type { Metadata } from "next";
import "./globals.css";
import "./website/website.css";

export const metadata: Metadata = {
  title: "Resume Builder",
  description: "Build professional resumes with ResumeCraft.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}