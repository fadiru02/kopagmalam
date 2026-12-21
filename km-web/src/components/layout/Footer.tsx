import Link from "next/link";
import { Box, Flex, Text } from "@radix-ui/themes";

export function Footer() {
  return (
    <Box
      asChild
      style={{
        background: "var(--brand-forest)",
        color: "var(--brand-canvas)",
        marginTop: 80,
      }}
    >
      <footer>
        <Flex
          direction={{ initial: "column", md: "row" }}
          justify="between"
          gap="6"
          style={{ maxWidth: "var(--page-max-width)", margin: "0 auto", padding: "48px 20px" }}
        >
          <Flex direction="column" gap="2">
            <Text
              as="span"
              style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: 28, lineHeight: 1 }}
            >
              kopagmalam
            </Text>
            <Text size="2" style={{ color: "rgb(247 242 233 / 75%)" }}>
              Kopi pilihan, pastry hangat, dan ruang kecil untuk pulang sejenak.
            </Text>
          </Flex>

          <Flex gap="8" wrap="wrap">
            <Flex direction="column" gap="2">
              <Text size="2" weight="bold">Menu</Text>
              <Link href="/katalog" style={{ color: "rgb(247 242 233 / 80%)", textDecoration: "none", fontSize: 14 }}>Katalog</Link>
              <Link href="/tentang" style={{ color: "rgb(247 242 233 / 80%)", textDecoration: "none", fontSize: 14 }}>Tentang</Link>
              <Link href="/kontak" style={{ color: "rgb(247 242 233 / 80%)", textDecoration: "none", fontSize: 14 }}>Kontak</Link>
            </Flex>
            <Flex direction="column" gap="2">
              <Text size="2" weight="bold">Kontak</Text>
              <Text size="2" style={{ color: "rgb(247 242 233 / 80%)" }}>Jl. Senja No. 12, Bandung</Text>
              <Text size="2" style={{ color: "rgb(247 242 233 / 80%)" }}>07.00-21.00</Text>
              <Text size="2" style={{ color: "rgb(247 242 233 / 80%)" }}>hello@kopagmalam.id</Text>
            </Flex>
          </Flex>
        </Flex>
      </footer>
    </Box>
  );
}
