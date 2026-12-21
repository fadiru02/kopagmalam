import { Badge } from "@radix-ui/themes";

export function StatusBadge({ children }: { children: React.ReactNode }) {
  return (
    <Badge color="brown" variant="soft" radius="full">
      {children}
    </Badge>
  );
}
