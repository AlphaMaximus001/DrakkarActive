import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CartProvider } from "@/context/cart-context";
import { AuthProvider } from "@/context/auth-context";
import { CartSheet } from "@/components/cart/cart-sheet";
import "./globals.css";

export const metadata: Metadata = {
  title: "Drakkar Active | Leggings That Think for You",
  description: "Built-in innerwear leggings. Zero layers. Zero distractions.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased bg-background text-foreground">
        <AuthProvider>
          <CartProvider>
            <SiteHeader />
            {children}
            <SiteFooter />
            <CartSheet />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

