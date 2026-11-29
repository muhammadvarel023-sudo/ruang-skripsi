import type { Metadata } from "next";
import Script from "next/script";
import { Newsreader, DM_Sans } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TelisikRiset: Pendampingan & Brainstorming Skripsi Kualitatif",
  description:
    "Temukan arah penelitianmu melalui diskusi, brainstorming, dan pendampingan 1-on-1 skripsi kualitatif Ilmu Komunikasi (fokus PR & peminatan komunikasi lainnya) dari Bab 1 hingga Bab 3.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${newsreader.variable} ${dmSans.variable}`}
    >
      <body className="bg-paper text-ink font-body antialiased">
        <a
          href="#main-content"
          className="fixed left-4 -top-24 z-[500] rounded-[10px] bg-accent px-4 py-2 text-sm font-semibold text-accent-ink transition-transform duration-200 focus:top-4"
        >
          Lewati ke konten utama
        </a>
        {children}
        <Script id="hallmark-slots" strategy="afterInteractive">
          {`document.documentElement.classList.add('js');`}
        </Script>
      </body>
    </html>
  );
}
