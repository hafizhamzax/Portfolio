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
      <body className="bg-gray-950 text-white font-sans min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">{children}</main>

        {/* Smooth separation */}
        <div className=" bg-gradient-to-t from-gray-900 to-gray-950"></div>
        <Footer />
      </body>
    </html>
  );
}
