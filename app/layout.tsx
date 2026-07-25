import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import { Toaster } from "react-hot-toast";
import ChatAssistant from "@/components/ChatAssistant";

export const metadata: Metadata = {
  title: "InkMind - AI Travel Blog Platform",
  description: "Write, discover, and get AI-powered travel blog recommendations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Navbar />
          {children}
          <Footer />
          <Toaster position="top-center" />
          <ChatAssistant />
        </Providers>
      </body>
    </html>
  );
}