import { Flex, Skeleton } from "@radix-ui/themes";

export default function Loading() {
  return (
    <Flex direction="column" gap="4" style={{ padding: 40 }}>
      <Skeleton width="200px" height="40px" />
      <Flex gap="4" wrap="wrap">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} width="100%" height="260px" style={{ flex: "1 1 280px" }} />
        ))}
      </Flex>
    </Flex>
  );
}
