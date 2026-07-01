import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "./_components/Footer";
import Header from "./_components/Header";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Hamza | Software Engineer | Full-Stack & Backend Developer",
  description:
    "Hamza is a Software Engineer specializing in building scalable full-stack applications, backend services, and cloud-native solutions using Next.js, React, Node.js, PostgreSQL, Docker, and more.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 font-sans min-h-screen flex flex-col relative overflow-x-hidden">
        {/* Global Background Layer */}
        <div
          className="fixed inset-0 bg-[url('/bg-full.png')] bg-cover bg-center opacity-40 z-[-1]"
          aria-hidden="true"
        />

        <Header />
        <main className="flex-grow relative z-0">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
