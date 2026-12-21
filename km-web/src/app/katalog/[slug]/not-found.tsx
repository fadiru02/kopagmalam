import Link from "next/link";
import { Button, Flex, Heading, Text } from "@radix-ui/themes";

export default function NotFound() {
  return (
    <Flex direction="column" align="center" justify="center" gap="4" style={{ minHeight: "60vh", padding: 20 }}>
      <Heading as="h1" style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: 48, lineHeight: 1 }}>
        Menu tidak ditemukan
      </Heading>
      <Text size="3" style={{ color: "var(--brand-muted)", textAlign: "center", maxWidth: 420 }}>
        Mungkin menu ini sudah tidak tersedia. Yuk kembali ke katalog.
      </Text>
      <Button asChild radius="full" style={{ background: "var(--brand-forest)", color: "white" }}>
        <Link href="/katalog">Kembali ke katalog</Link>
      </Button>
    </Flex>
  );
}
