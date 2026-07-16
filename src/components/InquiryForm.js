"use client";

import { useState } from "react";
import Input from "./Input";
import Button from "./Button";
import { validateInquiryForm } from "@/lib/validations";

export default function InquiryForm({ propertyId }) {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  function handleChange(e) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const { isValid, errors: validationErrors } = validateInquiryForm({
      ...formData,
      propertyId,
    });
    setErrors(validationErrors);
    if (!isValid) return;

    setStatus("submitting");

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, propertyId }),
      });

      if (!res.ok) throw new Error("Request failed");

      setStatus("success");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
        Your inquiry has been sent to the dealer.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        id="inquiry-name"
        name="name"
        label="Name"
        value={formData.name}
        onChange={handleChange}
        error={errors.name}
      />
      <div className="grid grid-cols-2 gap-3">
        <Input
          id="inquiry-phone"
          name="phone"
          label="Phone"
          value={formData.phone}
          onChange={handleChange}
        />
        <Input
          id="inquiry-email"
          name="email"
          type="email"
          label="Email"
          value={formData.email}
          onChange={handleChange}
        />
      </div>
      {errors.contact && <p className="text-xs text-red-600">{errors.contact}</p>}

      <div>
        <label htmlFor="inquiry-message" className="block text-sm font-medium text-gray-700">
          Message
        </label>
        <textarea
          id="inquiry-message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-600">Couldn't send your inquiry. Please try again.</p>
      )}

      <Button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending..." : "Send Inquiry"}
      </Button>
    </form>
  );
}
