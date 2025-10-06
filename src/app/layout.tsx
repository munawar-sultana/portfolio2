import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

export const metadata = {
  title: "Munawar Sultana | Portfolio",
  description: "Beautiful personal portfolio built with Next.js 15 + Tailwind CSS",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-b from-indigo-50 to-white text-gray-900">
        <Header />
        <main className="max-w-6xl mx-auto px-6 py-12">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
