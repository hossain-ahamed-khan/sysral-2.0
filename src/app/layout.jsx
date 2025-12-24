import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Sysral — Software Studio for Web, Mobile & Backend",
  description:
    "Sysral is a three-person software studio building modern web, mobile, and backend systems using Next.js, Flutter, and Python.",
  metadataBase: new URL("https://sysral.com"),
  openGraph: {
    title: "Sysral — Software Studio",
    description:
      "Modern web, mobile and backend solutions with Next.js, Flutter & Python.",
    url: "https://sysral.com",
    siteName: "Sysral",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}