import { Box, Button, Flex, Text } from "@radix-ui/themes";
import Link from "next/link";

export function EmptyState({
  title,
  description,
  ctaLabel,
  ctaHref,
}: {
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <Flex direction="column" align="center" gap="3" py="8">
      <Box
        style={{
          width: 64,
          height: 64,
          borderRadius: 999,
          background: "var(--brand-oat)",
        }}
      />
      <Text
        as="p"
        style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: 24 }}
      >
        {title}
      </Text>
      <Text size="2" style={{ color: "var(--brand-muted)", textAlign: "center", maxWidth: 360 }}>
        {description}
      </Text>
      {ctaLabel && ctaHref ? (
        <Button
          asChild
          radius="full"
          style={{ background: "var(--brand-forest)", color: "white" }}
        >
          <Link href={ctaHref}>{ctaLabel}</Link>
        </Button>
      ) : null}
    </Flex>
  );
}
