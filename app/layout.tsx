import './globals.css';
import React from 'react';
import Navbar from '../components/common/Navbar';

export const metadata = {
  title: 'MH 25 Cafe & Restro',
  description: "The City's First & Finest Destination for Incredible Flavors.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-zinc-950 text-zinc-50 antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
      </body>
    </html>
  );
}