import { contactData } from "@/data/contact";
import type { ContactFormData, ContactData } from "@/types/portfolio";

export const contactService = {
  async getContactData(): Promise<ContactData> {
    return contactData;
  },

  async sendMessage(data: ContactFormData): Promise<{ success: boolean }> {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(result?.error || "Unable to send message");
    }

    return result;
  },
};
