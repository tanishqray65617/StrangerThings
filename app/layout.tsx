import type { Metadata } from "next";
import { Inter, Libre_Baskerville, Jost } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import Footer from "@/components/Footer";
import MusicPlayer from "@/components/MusicPlayer";
import { MusicProvider } from "@/context/MusicContext";

const inter = Inter({ subsets: ["latin"] });
const libreBaskerville = Libre_Baskerville({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-serif",
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
});

export const metadata: Metadata = {
  title: "Stranger Things: The Game",
  description: "A retro-inspired survival horror experience.",
  icons: {
    icon: "/content-folder/favicon.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <MusicProvider>
        <body className={`${inter.className} ${libreBaskerville.variable} ${jost.variable}`}>
          <SmoothScroll>
            <Navbar />
            {children}
            <Footer />
          </SmoothScroll>
          <MusicPlayer />
        </body>
      </MusicProvider>
    </html>
  );
}
