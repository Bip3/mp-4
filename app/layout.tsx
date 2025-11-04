import "./globals.css";
import Link from "next/link";

export const metadata = {
    title: "Harvard Art Explorer",
    description: "Search Harvard Art Museums objects securely",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
        <body>
        <nav className="border-b bg-white">
            <div className="max-w-6xl mx-auto px-6 h-14 flex items-center gap-6">
                <Link href="/" className="font-semibold">Harvard Art Explorer</Link>
                <Link href="/about" className="text-sm opacity-80 hover:opacity-100">About</Link>
            </div>
        </nav>
        {children}
        <footer className="mt-10 mb-8" />
        </body>
        </html>
    );
}
