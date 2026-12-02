import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { AudioProvider } from "@/components/audio/AudioProvider";
import { MiniPlayer } from "@/components/audio/MiniPlayer";

const retolia = localFont({
  src: "./fonts/Retolia.ttf",
  variable: "--font-retolia",
  display: "swap",
});

const oskon = localFont({
  src: [
    {
      path: "./fonts/ZTBrosOskon90s-Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/ZTBrosOskon90s-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/ZTBrosOskon90s-Italic.otf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-oskon",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: "BeverlyLine — Why You So",
  description:
    "Official website of BeverlyLine. Stream Why You So on Spotify, watch Wasting Time, and explore upcoming concert dates and merch.",
  openGraph: {
    title: "BeverlyLine — Why You So",
    description: "Why You So is out now.",
    images: ["/images/why-you-so-cover.jpg"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${retolia.variable} ${oskon.variable} antialiased`}
    >
      <body className="zine-grain bg-[#202020] text-[#F2F4F8] selection:bg-[#3E79EF] selection:text-white">
        <SmoothScroll>
          <AudioProvider>
            {children}
            <MiniPlayer />
          </AudioProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
