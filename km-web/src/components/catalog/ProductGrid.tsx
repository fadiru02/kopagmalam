import { Grid } from "@radix-ui/themes";
import type { ReactNode } from "react";

export function ProductGrid({ children }: { children: ReactNode }) {
  return (
    <Grid columns={{ initial: "1", sm: "2", lg: "3" }} gap="5">
      {children}
    </Grid>
  );
}
