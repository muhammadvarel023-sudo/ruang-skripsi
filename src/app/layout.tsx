import type { Metadata } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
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
      className={`${jakarta.variable} ${inter.variable}`}
    >
      <body className="bg-paper text-ink font-body antialiased">
        <a
          href="#main-content"
          className="fixed left-4 -top-24 z-[500] rounded-[14px] bg-accent px-4 py-2 text-sm font-bold text-accent-ink transition-transform duration-200 focus:top-4"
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
