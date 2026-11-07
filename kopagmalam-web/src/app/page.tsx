import {
  Badge,
  Box,
  Button,
  Card,
  Container,
  Flex,
  Grid,
  Heading,
  Text,
} from "@radix-ui/themes";
import { getProducts } from "@/lib/api";

export const instant = false;

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ table?: string }>;
}) {
  const params = await searchParams;
  const table = params?.table;

  let products: Awaited<ReturnType<typeof getProducts>>["data"] = [];
  let error: string | null = null;
  try {
    const res = await getProducts({ perPage: 24 });
    products = res.data;
  } catch (e) {
    error = e instanceof Error ? e.message : "Gagal memuat katalog";
  }

  return (
    <Container size="4" py="6">
      <Flex direction="column" gap="4">
        <Flex align="center" justify="between" wrap="wrap" gap="3">
          <Box>
            <Heading size="7">Kopag Malam</Heading>
            <Text size="3" color="gray">
              Katalog menu - pesan langsung dari meja Anda
            </Text>
          </Box>
          {table ? (
            <Badge size="2" color="brown" variant="soft">
              Meja #{table}
            </Badge>
          ) : (
            <Badge size="2" color="gray" variant="soft">
              Scan QR di meja untuk mulai
            </Badge>
          )}
        </Flex>

        {error ? (
          <Card>
            <Text color="red">{error}</Text>
          </Card>
        ) : products.length === 0 ? (
          <Card>
            <Text color="gray">Belum ada produk.</Text>
          </Card>
        ) : (
          <Grid columns={{ initial: "1", xs: "2", md: "3", lg: "4" }} gap="4">
            {products.map((product) => (
              <Card key={product.id} size="2">
                <Flex direction="column" gap="2">
                  <Box
                    style={{
                      aspectRatio: "1 / 1",
                      background: "var(--gray-a3)",
                      borderRadius: "var(--radius-3)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Text size="6" color="gray">
                      ☕
                    </Text>
                  </Box>
                  <Flex direction="column" gap="1">
                    <Text weight="medium" size="3">
                      {product.name}
                    </Text>
                    {product.category?.name ? (
                      <Text size="1" color="gray">
                        {product.category.name}
                      </Text>
                    ) : null}
                  </Flex>
                  <Flex align="center" justify="between" mt="2">
                    <Text weight="bold" size="3">
                      Rp {Number(product.price).toLocaleString("id-ID")}
                    </Text>
                    <Button size="1" variant="soft" color="brown">
                      Tambah
                    </Button>
                  </Flex>
                </Flex>
              </Card>
            ))}
          </Grid>
        )}
      </Flex>
    </Container>
  );
}