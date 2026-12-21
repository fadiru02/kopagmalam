import { Box, Flex, Heading, Section, Text } from "@radix-ui/themes";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = {
  title: "Kontak - kopagmalam",
  description: "Hubungi kopagmalam.",
};

export default function ContactPage() {
  return (
    <Section size="2">
      <Box className="site-container" style={{ maxWidth: "var(--page-max-width)", margin: "0 auto", paddingInline: 20 }}>
        <Flex direction={{ initial: "column", lg: "row" }} gap="6" align="start">
          <Flex direction="column" gap="4" style={{ flex: 1 }}>
            <Text size="1" weight="bold" style={{ color: "var(--brand-terracotta-dark)", textTransform: "uppercase", letterSpacing: "0.2em", fontSize: 11 }}>
              Kontak
            </Text>
            <Heading as="h1" style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(40px, 6vw, 64px)", lineHeight: 1 }}>
              Mari ngobrol.
            </Heading>
            <Flex direction="column" gap="2">
              <Text size="3" style={{ color: "var(--brand-muted)" }}>Alamat: Jl. Senja No. 12, Bandung</Text>
              <Text size="3" style={{ color: "var(--brand-muted)" }}>Jam buka: 07.00-21.00</Text>
              <Text size="3" style={{ color: "var(--brand-muted)" }}>Email: hello@kopagmalam.id</Text>
              <Text size="3" style={{ color: "var(--brand-muted)" }}>Telepon: 022-1234-5678</Text>
            </Flex>
          </Flex>

          <Box
            style={{
              flex: 1,
              background: "var(--brand-forest)",
              color: "var(--brand-canvas)",
              borderRadius: 24,
              padding: 32,
            }}
          >
            <ContactForm />
          </Box>
        </Flex>
      </Box>
    </Section>
  );
}
