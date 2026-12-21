import { Box, Flex, Grid, Heading, Section, Text } from "@radix-ui/themes";
import Image from "next/image";

export const metadata = {
  title: "Tentang - kopagmalam",
  description: "Cerita dan nilai kopagmalam.",
};

export default function AboutPage() {
  const stats = [
    { value: "4", label: "Tahun melayani" },
    { value: "12", label: "Menu andalan" },
    { value: "200+", label: "Pelanggan harian" },
  ];

  return (
    <Section size="2">
      <Box className="site-container" style={{ maxWidth: "var(--page-max-width)", margin: "0 auto", paddingInline: 20 }}>
        <Flex direction="column" gap="6">
          <Flex direction={{ initial: "column", md: "row" }} gap="6" align="center">
            <Flex direction="column" gap="4" style={{ flex: 1 }}>
              <Text size="1" weight="bold" style={{ color: "var(--brand-terracotta-dark)", textTransform: "uppercase", letterSpacing: "0.2em", fontSize: 11 }}>
                Tentang kami
              </Text>
              <Heading as="h1" style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(40px, 6vw, 64px)", lineHeight: 1 }}>
                Cafe kecil yang dibuat dengan perhatian.
              </Heading>
              <Text size="3" style={{ color: "var(--brand-muted)", lineHeight: 1.6 }}>
                kopagmalam lahir dari keinginan sederhana: menyediakan kopi yang jujur, pastry yang hangat, dan ruang yang tenang untuk pulang sejenak.
              </Text>
            </Flex>
            <Box style={{ flex: 1, position: "relative", aspectRatio: "4 / 3", borderRadius: 32, overflow: "hidden" }}>
              <Image
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80"
                alt="Suasana cafe kopagmalam"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
              />
            </Box>
          </Flex>

          <Grid columns={{ initial: "1", md: "3" }} gap="5">
            {stats.map((stat) => (
              <Flex key={stat.label} direction="column" gap="1">
                <Text style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: 48, lineHeight: 1 }}>
                  {stat.value}
                </Text>
                <Text size="2" style={{ color: "var(--brand-muted)" }}>
                  {stat.label}
                </Text>
              </Flex>
            ))}
          </Grid>
        </Flex>
      </Box>
    </Section>
  );
}
