import './globals.css';
import type { Metadata } from 'next';
import { Space_Grotesk } from 'next/font/google';

const display = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display'
});

export const metadata: Metadata = {
  title: 'Dealer Inventory',
  description: 'Dealer car inventory demo site.'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={display.variable}>
      <body className="font-display">
        <header className="border-b border-black/5 bg-white/70 backdrop-blur">
          <div className="container-shell flex items-center justify-between py-6">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate">
                Dealer POC
              </p>
              <h1 className="text-xl font-semibold">Cardealer Inventory</h1>
            </div>
            <span className="rounded-full border border-ink/10 px-4 py-2 text-xs uppercase tracking-[0.2em]">
              Live Demo
            </span>
          </div>
        </header>
        <main className="container-shell py-12">{children}</main>
        <footer className="container-shell pb-12 text-xs text-slate">
          Built with Laravel, Filament, Next.js, and MySQL.
        </footer>
      </body>
    </html>
  );
}
