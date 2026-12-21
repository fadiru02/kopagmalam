"use client";

import { useState } from "react";
import { Button, Callout, Flex, Text, TextArea, TextField } from "@radix-ui/themes";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState("");

  function validate() {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Nama wajib diisi.";
    if (!email.trim()) next.email = "Email wajib diisi.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "Format email tidak valid.";
    if (!subject.trim()) next.subject = "Subjek wajib diisi.";
    if (!message.trim()) next.message = "Pesan wajib diisi.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit() {
    setServerError("");
    setSuccess(false);
    if (!validate()) return;
    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = await response.json();
      if (!response.ok) {
        if (data?.errors) {
          const fieldErrors: Record<string, string> = {};
          Object.entries(data.errors).forEach(([key, value]) => {
            fieldErrors[key] = Array.isArray(value) ? value[0] : String(value);
          });
          setErrors(fieldErrors);
        }
        setServerError(data?.message || "Pesan gagal dikirim.");
        return;
      }
      setSuccess(true);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setServerError("Terjadi kesalahan jaringan. Coba lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Flex direction="column" gap="4">
      {serverError ? (
        <Callout.Root color="red">
          <Callout.Text>{serverError}</Callout.Text>
        </Callout.Root>
      ) : null}
      {success ? (
        <Callout.Root color="green">
          <Callout.Text>Pesan Anda telah terkirim. Kami akan membalas segera.</Callout.Text>
        </Callout.Root>
      ) : null}

      <Flex direction="column" gap="2">
        <Text as="label" size="2" weight="bold" style={{ color: "var(--brand-canvas)" }}>Nama</Text>
        <TextField.Root value={name} onChange={(e) => setName(e.target.value)} disabled={submitting} />
        {errors.name ? <Text size="1" color="red">{errors.name}</Text> : null}
      </Flex>

      <Flex direction="column" gap="2">
        <Text as="label" size="2" weight="bold" style={{ color: "var(--brand-canvas)" }}>Email</Text>
        <TextField.Root value={email} onChange={(e) => setEmail(e.target.value)} disabled={submitting} />
        {errors.email ? <Text size="1" color="red">{errors.email}</Text> : null}
      </Flex>

      <Flex direction="column" gap="2">
        <Text as="label" size="2" weight="bold" style={{ color: "var(--brand-canvas)" }}>Subjek</Text>
        <TextField.Root value={subject} onChange={(e) => setSubject(e.target.value)} disabled={submitting} />
        {errors.subject ? <Text size="1" color="red">{errors.subject}</Text> : null}
      </Flex>

      <Flex direction="column" gap="2">
        <Text as="label" size="2" weight="bold" style={{ color: "var(--brand-canvas)" }}>Pesan</Text>
        <TextArea value={message} onChange={(e) => setMessage(e.target.value)} disabled={submitting} />
        {errors.message ? <Text size="1" color="red">{errors.message}</Text> : null}
      </Flex>

      <Button
        radius="full"
        size="3"
        onClick={handleSubmit}
        disabled={submitting}
        style={{ background: "var(--brand-forest)", color: "white", width: "fit-content" }}
      >
        {submitting ? "Mengirim..." : "Kirim pesan"}
      </Button>
    </Flex>
  );
}
