"use client";

import { Flex, IconButton, Text } from "@radix-ui/themes";

export function QuantityStepper({
  value,
  onChange,
  min = 1,
}: {
  value: number;
  onChange: (next: number) => void;
  min?: number;
}) {
  return (
    <Flex align="center" gap="3">
      <IconButton
        radius="full"
        variant="soft"
        aria-label="Kurangi jumlah"
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        -
      </IconButton>
      <Text size="4" weight="bold" style={{ minWidth: 28, textAlign: "center" }}>
        {value}
      </Text>
      <IconButton
        radius="full"
        variant="soft"
        aria-label="Tambah jumlah"
        onClick={() => onChange(value + 1)}
      >
        +
      </IconButton>
    </Flex>
  );
}
