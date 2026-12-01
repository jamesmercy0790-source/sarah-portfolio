import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sarah | Portfolio & Selected Work",
  description: "A considered portfolio concept for Sarah — a place for her story, work and next chapter.",
  openGraph: {
    title: "Sarah — Portfolio",
    description: "A considered portfolio of selected work, ideas and impact.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
