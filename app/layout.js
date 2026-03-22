import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Makan Apa Hari Ini? | AI Food Recommendation",
  description:
    "Bingung mau makan apa? AI bantu kamu pilih makanan berdasarkan budget, mood, dan preferensi. Cepat, fun, dan relatable! 🍜",
  keywords: ["makan", "rekomendasi", "AI", "makanan", "budget", "mood", "Gen Z"],
  openGraph: {
    title: "Makan Apa Hari Ini? 🍜",
    description: "AI bantu kamu pilih makanan berdasarkan budget & mood!",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0a0a0f",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#0a0a0f] text-[#f0f0f5]">
        {children}
      </body>
    </html>
  );
}
