import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "John Ojasanya — Software Engineer";
const description = "I’m John Ojasanya, a software engineer interested in building practical solutions, exploring emerging technologies and turning ideas into useful products.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title,
  description,
  applicationName: "John Ojasanya Portfolio",
  keywords: ["John Ojasanya", "Software Engineer", "Web Development", "React", "Next.js"],
  authors: [{ name: "John Ojasanya" }],
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "John Ojasanya",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#080b11",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
