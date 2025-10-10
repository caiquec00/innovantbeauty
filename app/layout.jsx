import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata = {
  title: "Innovant Beauty by Dani",
  description: "Beleza natural, cuidado essencial.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="relative">
        <Navbar />
        <main className="pt-20">{/* pt-20 = 80px, altura do navbar fixo */}
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
