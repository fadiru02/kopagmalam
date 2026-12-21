"use client";

import { Tabs } from "@radix-ui/themes";
import { useRouter, useSearchParams } from "next/navigation";

const categories = ["Semua", "Kopi", "Non Kopi", "Pastry"] as const;

export function CategoryFilter() {
  const router = useRouter();
  const params = useSearchParams();
  const active = params.get("category") ?? "Semua";

  return (
    <Tabs.Root
      className="category-tabs"
      value={active}
      onValueChange={(value) => {
        const next = new URLSearchParams(params.toString());
        if (value === "Semua") next.delete("category");
        else next.set("category", value);
        router.push(`/katalog?${next.toString()}`);
      }}
    >
      <Tabs.List>
        {categories.map((category) => (
          <Tabs.Trigger key={category} value={category}>
            {category}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
    </Tabs.Root>
  );
}
