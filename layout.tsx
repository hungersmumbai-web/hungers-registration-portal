import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HUNGERS | Registration Portal",
  description: "Register with HUNGERS as an employer, candidate, artist, or guest."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}