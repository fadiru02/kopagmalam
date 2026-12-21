"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Badge,
  Box,
  Dialog,
  Flex,
  IconButton,
  Text,
} from "@radix-ui/themes";
import { useCart } from "@/components/cart/CartProvider";

const navItems = [
  { href: "/", label: "Beranda" },
  { href: "/katalog", label: "Katalog" },
  { href: "/tentang", label: "Tentang" },
  { href: "/kontak", label: "Kontak" },
];

function CartIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 6h15l-1.5 9h-12L6 6Zm0 0L5 3H2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="20" r="1.5" fill="currentColor" />
      <circle cx="18" cy="20" r="1.5" fill="currentColor" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const { totalItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Box
      asChild
      position="sticky"
      top="0"
      style={{
        zIndex: 50,
        background: "color-mix(in srgb, var(--brand-canvas) 88%, transparent)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid var(--border-subtle)",
      }}
    >
      <header>
        <Flex
          align="center"
          justify="between"
          style={{ height: 74, maxWidth: "var(--page-max-width)", margin: "0 auto", padding: "0 20px" }}
        >
          <Link href="/" style={{ textDecoration: "none", color: "var(--brand-ink)" }}>
            <Text
              as="span"
              style={{
                fontFamily: "var(--font-display), Georgia, serif",
                fontSize: 26,
                lineHeight: 1,
              }}
            >
              kopagmalam
            </Text>
          </Link>

          <Flex gap="6" align="center" className="hidden md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  textDecoration: "none",
                  color: pathname === item.href ? "var(--brand-forest)" : "var(--brand-muted)",
                  fontWeight: 600,
                  fontSize: 14,
                }}
              >
                {item.label}
              </Link>
            ))}
          </Flex>

          <Flex align="center" gap="2">
            <IconButton
              variant="ghost"
              radius="full"
              aria-label="Keranjang"
              asChild
            >
              <Link href="/checkout" style={{ position: "relative" }}>
                <CartIcon />
                {totalItems > 0 ? (
                  <Badge
                    color="brown"
                    variant="solid"
                    style={{
                      position: "absolute",
                      top: -6,
                      right: -8,
                      minWidth: 18,
                      height: 18,
                      borderRadius: 999,
                      fontSize: 10,
                    }}
                  >
                    {totalItems}
                  </Badge>
                ) : null}
              </Link>
            </IconButton>

            <Box className="md:hidden">
              <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
                <Dialog.Trigger>
                  <IconButton variant="ghost" radius="full" aria-label="Menu">
                    <MenuIcon />
                  </IconButton>
                </Dialog.Trigger>
                <Dialog.Content
                  style={{
                    maxWidth: 320,
                    width: "85vw",
                  }}
                >
                  <Dialog.Title>Menu</Dialog.Title>
                  <Flex direction="column" gap="3" mt="3">
                    {navItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        style={{
                          textDecoration: "none",
                          color: pathname === item.href ? "var(--brand-forest)" : "var(--brand-ink)",
                          fontWeight: 600,
                          fontSize: 16,
                          padding: "8px 0",
                        }}
                      >
                        {item.label}
                      </Link>
                    ))}
                    <Link
                      href="/katalog"
                      onClick={() => setMenuOpen(false)}
                      style={{
                        textDecoration: "none",
                        color: "var(--brand-forest)",
                        fontWeight: 700,
                        fontSize: 16,
                        padding: "8px 0",
                      }}
                    >
                      Lihat menu
                    </Link>
                  </Flex>
                </Dialog.Content>
              </Dialog.Root>
            </Box>
          </Flex>
        </Flex>
      </header>
    </Box>
  );
}
