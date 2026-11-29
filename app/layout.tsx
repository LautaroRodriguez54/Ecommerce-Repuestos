import { Inter, Oswald } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import type { Metadata } from "next";
import { NavBar } from "../components/navBar/NavBar";
import { Footer } from "../components/footer/Footer.jsx";
import { AuthProviderWrapper } from "../components/auth/AuthProviderWrapper";
import { ChatBot } from "../components/chatBot/ChatBot";
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Altamira Group S.A.",
  description:
    "Altamira Group S.A. es una empresa dedicada a la importación y distribución de repuestos automotrices",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-AR"
      className={`${inter.variable} ${oswald.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body>
        <AuthProviderWrapper>
          <div className="appShell">
            <header>
              <NavBar />
            </header>
            <main>
              <Suspense fallback={<p>Cargando página...</p>}>
                {children}
              </Suspense>
              <ChatBot />
            </main>
          </div>
          <footer>
            <Footer />
          </footer>
        </AuthProviderWrapper>
      </body>
    </html>
  );
}
