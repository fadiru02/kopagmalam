"use client";

import { SegmentedControl } from "@radix-ui/themes";

export function ServingToggle({
  value,
  onChange,
}: {
  value: "hot" | "iced";
  onChange: (value: "hot" | "iced") => void;
}) {
  return (
    <SegmentedControl.Root value={value} onValueChange={(v) => onChange(v as "hot" | "iced")}>
      <SegmentedControl.Item value="hot">Panas</SegmentedControl.Item>
      <SegmentedControl.Item value="iced">Dingin</SegmentedControl.Item>
    </SegmentedControl.Root>
  );
}
