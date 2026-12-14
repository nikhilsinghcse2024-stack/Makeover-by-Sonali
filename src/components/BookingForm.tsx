import React, { useEffect, useState } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "../data/site";
import { trackEvent } from "../lib/analytics";
import {
  buildWhatsAppBookingUrl,
  checkRateLimit,
  getTodayIsoDate,
  postBookingWebhook,
  recordBookingSubmission,
  validateBooking,
} from "../lib/booking";
import { Button } from "./Button";

const SERVICE_OPTIONS = [
  "Bridal Makeup",
  "Engagement / Nikah / Reception",
  "Party / Family Makeup",
  "Hair Styling",
  "Silk Bliss Hair Treatment",
  "Bridal Nail Extensions",
  "Manicure & Pedicure",
];

const OCCASION_OPTIONS = [
  "Bridal / Wedding",
  "Engagement",
  "Nikah",
  "Reception",
  "Party / Sangeet",
  "Hair / Nails Appointment",
  "Other",
];

interface BookingFormProps {
  initialServices?: string[];
  initialOccasion?: string;
  initialMessage?: string;
  idPrefix?: string;
  onSubmitted?: () => void;
}

export function BookingForm({
  initialServices = [],
  initialOccasion = "Bridal / Wedding",
  initialMessage = "",
  idPrefix = "booking",
  onSubmitted,
}: BookingFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [occasion, setOccasion] = useState(initialOccasion);
  const [eventDate, setEventDate] = useState("");
  const [services, setServices] = useState<string[]>(initialServices);
  const [locationPreference, setLocationPreference] = useState<
    "At studio" | "At my venue"
  >("At studio");
  const [message, setMessage] = useState(initialMessage);
  const [honeypot, setHoneypot] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [rateError, setRateError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  useEffect(() => {
    if (initialServices.length > 0) {
      setServices(initialServices);
    }
    if (initialOccasion) {
      setOccasion(initialOccasion);
    }
    if (initialMessage) {
      setMessage(initialMessage);
    }
  }, [initialServices, initialOccasion, initialMessage]);

  const toggleService = (label: string) => {
    setServices((prev) =>
      prev.includes(label) ? prev.filter((s) => s !== label) : [...prev, label]
    );
    if (errors.services) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.services;
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRateError(null);

    // Silent honeypot protection against automated bots
    if (honeypot.trim().length > 0) {
      setWhatsappUrl(
        buildWhatsAppBookingUrl({
          name: "Guest",
          phone: "9999999999",
          occasion,
          eventDate: getTodayIsoDate(),
          services: ["Bridal Makeup"],
          locationPreference,
          message: "",
        })
      );
      return;
    }

    if (!checkRateLimit()) {
      setRateError(
        "We just received your request. Please wait a few seconds before submitting another enquiry."
      );
      return;
    }

    const payload = {
      name,
      phone,
      occasion,
      eventDate,
      services,
      locationPreference,
      message,
    };

    const nextErrors = validateBooking(payload);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    const waUrl = buildWhatsAppBookingUrl(payload);
    await postBookingWebhook(payload);
    recordBookingSubmission();

    trackEvent("booking_submit", {
      occasion,
      locationPreference,
      services,
    });

    setSubmitting(false);
    setWhatsappUrl(waUrl);
    onSubmitted?.();

    // Trigger WhatsApp handoff using a native anchor element rather than window.open
    try {
      const link = document.createElement("a");
      link.href = waUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      // Fallback button stays visible in the confirmation view.
    }
  };

  const minDate = getTodayIsoDate();

  if (whatsappUrl) {
    return (
      <div className="rounded-3xl border border-[#E8D5B7] bg-[#FBF7F2] p-6 text-center sm:p-8">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#F3E0DC] text-[#B76E79]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="font-serif text-2xl font-medium text-[#2A1A1F]">
          Consultation Request Ready
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#7A6A6E]">
          Thank you, {name.trim()}. Your details have been prepared for{" "}
          {SITE_CONFIG.brand.name}. Tap below if WhatsApp did not open
          automatically.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_booking_continue")}
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Send on WhatsApp ({SITE_CONFIG.contact.phoneDisplay})
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setWhatsappUrl(null);
            }}
          >
            Edit Request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot field for bot deterrence */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>Leave blank</label>
        <input
          id={`${idPrefix}-website`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="mb-1.5 block text-xs font-medium tracking-wide text-[#2A1A1F]"
          >
            Full Name *
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((p) => ({ ...p, name: "" }));
            }}
            aria-invalid={Boolean(errors.name)}
            className="w-full rounded-2xl border border-[#E8D5B7] bg-white px-4 py-3 text-sm text-[#2A1A1F] placeholder:text-[#7A6A6E]/60 focus:border-[#B76E79] focus:outline-none"
          />
          {errors.name ? (
            <p className="mt-1.5 text-xs text-[#9C5662]">{errors.name}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-phone`}
            className="mb-1.5 block text-xs font-medium tracking-wide text-[#2A1A1F]"
          >
            Mobile / WhatsApp (10-digit India) *
          </label>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            inputMode="numeric"
            required
            autoComplete="tel"
            placeholder="e.g. 98765 43210"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((p) => ({ ...p, phone: "" }));
            }}
            aria-invalid={Boolean(errors.phone)}
            className="w-full rounded-2xl border border-[#E8D5B7] bg-white px-4 py-3 text-sm text-[#2A1A1F] placeholder:text-[#7A6A6E]/60 focus:border-[#B76E79] focus:outline-none tabular-nums"
          />
          {errors.phone ? (
            <p className="mt-1.5 text-xs text-[#9C5662]">{errors.phone}</p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-occasion`}
            className="mb-1.5 block text-xs font-medium tracking-wide text-[#2A1A1F]"
          >
            Occasion *
          </label>
          <select
            id={`${idPrefix}-occasion`}
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
            className="w-full rounded-2xl border border-[#E8D5B7] bg-white px-4 py-3 text-sm text-[#2A1A1F] focus:border-[#B76E79] focus:outline-none"
          >
            {OCCASION_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-date`}
            className="mb-1.5 block text-xs font-medium tracking-wide text-[#2A1A1F]"
          >
            Event Date *
          </label>
          <input
            id={`${idPrefix}-date`}
            type="date"
            min={minDate}
            required
            value={eventDate}
            onChange={(e) => {
              setEventDate(e.target.value);
              if (errors.eventDate) setErrors((p) => ({ ...p, eventDate: "" }));
            }}
            aria-invalid={Boolean(errors.eventDate)}
            className="w-full rounded-2xl border border-[#E8D5B7] bg-white px-4 py-3 text-sm text-[#2A1A1F] focus:border-[#B76E79] focus:outline-none tabular-nums"
          />
          {errors.eventDate ? (
            <p className="mt-1.5 text-xs text-[#9C5662]">{errors.eventDate}</p>
          ) : null}
        </div>
      </div>

      <div>
        <span className="mb-2 block text-xs font-medium tracking-wide text-[#2A1A1F]">
          Services Needed *
        </span>
        <div className="flex flex-wrap gap-2">
          {SERVICE_OPTIONS.map((item) => {
            const active = services.includes(item);
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => toggleService(item)}
                className={`rounded-full border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? "border-[#B76E79] bg-[#B76E79] text-white"
                    : "border-[#E8D5B7] bg-white text-[#2A1A1F] hover:border-[#B76E79]"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
        {errors.services ? (
          <p className="mt-1.5 text-xs text-[#9C5662]">{errors.services}</p>
        ) : null}
      </div>

      <div>
        <span className="mb-2 block text-xs font-medium tracking-wide text-[#2A1A1F]">
          Location Preference
        </span>
        <div className="grid grid-cols-2 gap-2.5">
          {(["At studio", "At my venue"] as const).map((opt) => {
            const active = locationPreference === opt;
            return (
              <button
                key={opt}
                type="button"
                aria-pressed={active}
                onClick={() => setLocationPreference(opt)}
                className={`rounded-2xl border px-4 py-2.5 text-xs font-medium transition-colors sm:text-sm ${
                  active
                    ? "border-[#2A1A1F] bg-[#2A1A1F] text-[#FBF7F2]"
                    : "border-[#E8D5B7] bg-white text-[#2A1A1F] hover:border-[#B76E79]"
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-message`}
          className="mb-1.5 block text-xs font-medium tracking-wide text-[#2A1A1F]"
        >
          Notes, Outfit Colour or Family Looks (Optional)
        </label>
        <textarea
          id={`${idPrefix}-message`}
          rows={3}
          placeholder="Tell us about your ceremony timing, family makeup count, or preferred artist..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-2xl border border-[#E8D5B7] bg-white px-4 py-3 text-sm text-[#2A1A1F] placeholder:text-[#7A6A6E]/60 focus:border-[#B76E79] focus:outline-none"
        />
      </div>

      {rateError ? (
        <p role="alert" className="text-xs font-medium text-[#9C5662]">
          {rateError}
        </p>
      ) : null}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#7A6A6E]">
          Bridal dates fill fast. Book your trial early.
        </p>
        <Button type="submit" size="lg" disabled={submitting}>
          {submitting ? "Sending Request..." : "Request Consultation"}
        </Button>
      </div>
    </form>
  );
}
