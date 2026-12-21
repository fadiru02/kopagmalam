"use client";

import { Button, Flex } from "@radix-ui/themes";
import { Callout } from "@radix-ui/themes";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Flex direction="column" align="center" justify="center" gap="4" style={{ minHeight: "60vh", padding: 20 }}>
      <Callout.Root color="red">
        <Callout.Text>Terjadi kesalahan. {error.message}</Callout.Text>
      </Callout.Root>
      <Button onClick={reset} radius="full" style={{ background: "var(--brand-forest)", color: "white" }}>
        Coba lagi
      </Button>
    </Flex>
  );
}
