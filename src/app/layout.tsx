import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "City Eye Specialists - Premium Ophthalmic Care | Auckland NZ",
  description: "Expert ophthalmologists providing individually tailored eye care. Specializing in cataracts, glaucoma, retina surgery, and comprehensive ophthalmic treatments in Auckland.",
  keywords: "ophthalmologist Auckland, eye specialist New Zealand, cataract surgery, glaucoma treatment, retina specialist, ophthalmic care",
  authors: [{ name: "City Eye Specialists" }],
  openGraph: {
    title: "City Eye Specialists - Premium Ophthalmic Care",
    description: "Expert ophthalmologists providing individually tailored eye care in Auckland, New Zealand.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-inter antialiased">
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
