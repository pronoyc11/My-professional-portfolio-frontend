"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { contactData } from "@/data/contact";
import { contactService } from "@/services/contact.service";
import type { ContactFormData } from "@/types/portfolio";
import { Container } from "@/app/components/ui/container";
import { Button } from "@/app/components/ui/button";
import { GlassCard } from "@/app/components/ui/glass-card";
import { SectionTitle } from "@/app/components/ui/section-title";

const contactItems = [
  {
    label: contactData.labels.email,
    value: contactData.email,
    icon: Mail,
    href: `mailto:${contactData.email}`,
  },
  {
    label: contactData.labels.phone,
    value: contactData.phone,
    icon: Phone,
    href: `tel:${contactData.phone}`,
  },
  {
    label: contactData.labels.location,
    value: contactData.location,
    icon: MapPin,
    href: "#",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    message: "",
  });
  const [isSending, setIsSending] = useState(false);
  const [formStatus, setFormStatus] = useState<string | null>(null);

  function updateField(field: keyof ContactFormData, value: string) {
    setFormData((current) => ({ ...current, [field]: value }));
    setFormStatus(null);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSending(true);
    setFormStatus(null);

    try {
      await contactService.sendMessage(formData);

      setFormData({ name: "", email: "", message: "" });
      setFormStatus("Thanks! Your message has been sent.");
    } catch {
      setFormStatus(
        "Something went wrong while sending your message. Please try again."
      );
    } finally {
      setIsSending(false);
    }

  }

  return (
    <section id="contact" className="py-24 sm:py-28">
      <Container>
        <SectionTitle
          eyebrow={contactData.section.eyebrow}
          title={contactData.section.title}
          description={contactData.section.description}
        />

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-4">
            {contactItems.map((item) => (
              <GlassCard key={item.label} className="p-6 sm:p-7">
                <a href={item.href} className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-strong)] text-[var(--accent)]">
                    <item.icon size={22} />
                  </span>
                  <span>
                    <span className="block text-sm text-[var(--muted)]">
                      {item.label}
                    </span>
                    <span className="font-medium text-[var(--foreground)]">{item.value}</span>
                  </span>
                </a>
              </GlassCard>
            ))}
          </div>

          <GlassCard className="p-7 sm:p-8">
            <form
              className="grid gap-4"
              onSubmit={handleSubmit}
              action="https://formsubmit.co/pronoyc11@gmail.com"
            >
              <label className="grid gap-2 text-sm text-[var(--muted)]">
                {contactData.form.nameLabel}
                <input
                  name="name"
                  value={formData.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  required
                  maxLength={100}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-[var(--foreground)] outline-none transition duration-300 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20"
                />
              </label>
              <label className="grid gap-2 text-sm text-[var(--muted)]">
                {contactData.form.emailLabel}
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  required
                  maxLength={254}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-[var(--foreground)] outline-none transition duration-300 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20"
                />
              </label>
              <label className="grid gap-2 text-sm text-[var(--muted)]">
                {contactData.form.messageLabel}
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={(event) =>
                    updateField("message", event.target.value)
                  }
                  required
                  maxLength={5000}
                  rows={5}
                  className="resize-none rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-[var(--foreground)] outline-none transition duration-300 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20"
                />
              </label>
              <Button
                type="submit"
                className="w-full sm:w-fit"
                disabled={isSending}
              >
                {contactData.form.submitText} <Send size={16} />
              </Button>
              {formStatus && (
                <p role="status" className="text-sm text-[var(--muted)]">
                  {formStatus}
                </p>
              )}
            </form>
          </GlassCard>
        </div>
      </Container>
    </section>
  );
}
