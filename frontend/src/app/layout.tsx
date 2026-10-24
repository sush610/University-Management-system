import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AiChatbot from '@/components/AiChatbot';

export const metadata: Metadata = {
  title: 'Global University Management System (UMS)',
  description: 'Production-Ready Enterprise University Management Portal for Students, Faculty, and Administration.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <AiChatbot />
      </body>
    </html>
  );
}
