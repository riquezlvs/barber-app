import { Geist, Geist_Mono, Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
})

const carnivaleeFreakshow = localFont({
  src: "../../public/fonts/CarnevaleeFreakshow.ttf",
  variable: "--font-carnivalee-freakshow", 
});

export const metadata = {
  title: "BarberClub",
  description: "Site de agendamentos da BarberClub",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pr-br">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${carnivaleeFreakshow.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
