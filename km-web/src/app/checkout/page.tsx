"use client";

import { useRef, useState } from "react";
import { Box, Flex, Heading, Section, Text } from "@radix-ui/themes";
import { CheckoutForm, type CheckoutFormHandle } from "@/components/checkout/CheckoutForm";
import { OrderSummary } from "@/components/checkout/OrderSummary";

export default function CheckoutPage() {
  const formRef = useRef<CheckoutFormHandle>(null);
  const [submitting, setSubmitting] = useState(false);

  return (
    <Section size="2">
      <Box className="checkout-container" style={{ maxWidth: "var(--checkout-max-width)", margin: "0 auto", paddingInline: 20 }}>
        <Flex direction="column" gap="2" mb="5">
          <Heading
            as="h1"
            style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(40px, 6vw, 64px)", lineHeight: 1 }}
          >
            Checkout
          </Heading>
          <Text size="3" style={{ color: "var(--brand-muted)" }}>
            Lengkapi data pengambilan dan pembayaran.
          </Text>
        </Flex>

        <Flex direction={{ initial: "column", lg: "row" }} gap="6" align="start">
          <Box style={{ flex: 1, minWidth: 0 }}>
            <CheckoutForm ref={formRef} submitting={submitting} setSubmitting={setSubmitting} />
          </Box>
          <Box style={{ width: "100%", maxWidth: 420 }}>
            <OrderSummary submitting={submitting} formRef={formRef} />
          </Box>
        </Flex>
      </Box>
    </Section>
  );
}
