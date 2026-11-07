import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Theme } from "@radix-ui/themes";
import "@radix-ui/themes/styles.css";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Kopag Malam",
  description: "Katalog menu Kopag Malam - pesan & bayar via QR meja",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={plusJakarta.variable}>
      <body className="min-h-full antialiased">
        <Theme accentColor="brown" grayColor="sand" radius="large" scaling="100%">
          {children}
        </Theme>
      </body>
    </html>
  );
}