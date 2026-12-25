import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  icons: { icon: "/mark.svg" },
  title: "Mousom Koley | AI/ML & Python Software Engineer",
  description:
    "Interactive portfolio of Mousom Koley — AI/ML, Python software engineering, Generative AI, data analytics and intelligent application projects.",
  keywords: [
    "Mousom Koley",
    "AI ML Engineer",
    "Python Developer",
    "Data Analyst",
    "Generative AI",
    "Machine Learning",
    "Kolkata",
  ],
  authors: [{ name: "Mousom Koley" }],
  openGraph: {
    title: "Mousom Koley | AI/ML & Python Software Engineer",
    description: "Building intelligent systems from data, code and real-world problems.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
