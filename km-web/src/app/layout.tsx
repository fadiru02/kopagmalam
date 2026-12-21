import type { Metadata } from "next";
import { Suspense } from "react";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import { Theme } from "@radix-ui/themes";
import "./globals.css";
import { CartProvider } from "@/components/cart/CartProvider";
import { Header } from "@/components/layout/Header";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { Footer } from "@/components/layout/Footer";

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "kopagmalam",
  description: "Kopi pilihan, pastry hangat, dan ruang kecil untuk pulang sejenak.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${sans.variable} ${display.variable}`}>
      <body>
        <Theme
          appearance="light"
          accentColor="brown"
          grayColor="sand"
          panelBackground="solid"
          radius="large"
          scaling="100%"
        >
          <CartProvider>
            <ToastProvider>
              <Suspense fallback={null}>
                <Header />
              </Suspense>
              <main style={{ minHeight: "calc(100vh - 74px)" }}>{children}</main>
              <Footer />
            </ToastProvider>
          </CartProvider>
        </Theme>
      </body>
    </html>
  );
}
