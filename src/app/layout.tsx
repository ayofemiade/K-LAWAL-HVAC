import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/smooth-scroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: 'swap',
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "K LAWAL HVAC | The Gold Standard in Climate Engineering",
  description: "Elite HVAC engineering for luxury estates and industrial complexes. Experience precision comfort with our master-certified team.",
  openGraph: {
    title: "K LAWAL HVAC | Elite Climate Engineering",
    description: "The gold standard in luxury HVAC solutions.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} scroll-smooth selection:bg-primary selection:text-black`}
    >
      <body className="bg-background text-foreground font-sans">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
