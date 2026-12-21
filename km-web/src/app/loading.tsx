import { Flex, Text } from "@radix-ui/themes";

export default function Loading() {
  return (
    <Flex direction="column" gap="3" style={{ padding: 40 }}>
      <Text size="5" style={{ color: "var(--brand-muted)" }}>Memuat...</Text>
    </Flex>
  );
}
