import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-950 text-white min-h-screen flex flex-col`}>
        <nav className="p-6 flex justify-between items-center border-b border-white/10">
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            <a href="/">StartupBoost</a>
          </h1>
          <div className="space-x-6 text-sm font-medium">
            <a href="/deals" className="hover:text-blue-400 transition">Deals</a>
            <a href="/dashboard" className="hover:text-blue-400 transition">Dashboard</a>
            <a href="/auth/login" className="bg-blue-600 px-4 py-2 rounded-lg">Login</a>
          </div>
        </nav>

        <main className="flex-grow">
          {children}
        </main>

        <footer className="p-8 border-t border-white/10 mt-auto">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
            <p>© {new Date().getFullYear()} StartupBoost. All rights reserved.</p>
            <div className="flex space-x-6">
              <a href="/privacy" className="hover:text-white transition">Privacy Policy</a>
              <a href="/terms" className="hover:text-white transition">Terms of Service</a>
              <a href="/contact" className="hover:text-white transition">Contact</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}