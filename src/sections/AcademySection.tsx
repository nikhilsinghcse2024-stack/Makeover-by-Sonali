import React, { useState } from "react";
import { Check, CheckCircle2, GraduationCap } from "lucide-react";
import { Button } from "../components/Button";
import { Section, SectionHeader } from "../components/Section";
import { SITE_CONFIG } from "../data/site";
import { trackEvent } from "../lib/analytics";
import {
  isValidIndianPhone,
  normalizeIndianPhone,
} from "../lib/booking";

export function AcademySection() {
  const [studentName, setStudentName] = useState("");
  const [studentPhone, setStudentPhone] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(
    SITE_CONFIG.academy.courses[0].title
  );
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [whatsappHref, setWhatsappHref] = useState<string | null>(null);

  const handleAcademyEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim().length > 0) return;

    if (!studentName.trim() || studentName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!isValidIndianPhone(studentPhone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    setError(null);
    trackEvent("academy_request_details", { course: selectedCourse });

    const text = encodeURIComponent(
      `Hello ${SITE_CONFIG.brand.name}, I would like course details, batch timings, and fee structure for the Makeup Academy.\nName: ${studentName.trim()}\nPhone: +91 ${normalizeIndianPhone(studentPhone)}\nCourse: ${selectedCourse}`
    );
    const url = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${text}`;
    setWhatsappHref(url);

    try {
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      // Fallback button stays available in UI.
    }
  };

  return (
    <Section id="academy" surface="blush">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <SectionHeader
            eyebrow="Makeup Academy · Agra"
            title="Hands-on studio training"
            emphasis="by working artists"
            subtitle={SITE_CONFIG.academy.notice}
          />

          <div className="mt-8 space-y-4">
            {SITE_CONFIG.academy.courses.map((course) => (
              <article
                key={course.id}
                className="rounded-[1.75rem] border border-[#E8D5B7] bg-[#FBF7F2] p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif text-2xl font-medium text-[#2A1A1F]">
                    {course.title}
                  </h3>
                  <span className="text-xs font-semibold text-[#B76E79] tabular-nums">
                    {course.fee}
                  </span>
                </div>

                <p className="mt-1 text-xs text-[#7A6A6E] tabular-nums">
                  {course.duration} · {course.schedule}
                </p>

                <ul className="mt-4 space-y-2 border-t border-[#E8D5B7]/75 pt-4 text-sm text-[#7A6A6E]">
                  {course.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#B76E79]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-[2rem] border border-[#E8D5B7] bg-white p-6 shadow-[0_20px_50px_-25px_rgba(42,26,31,0.14)] sm:p-8">
            <div className="mb-4 flex items-center gap-2.5 text-[#B76E79]">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.14em] uppercase">
                Admissions Enquiry
              </span>
            </div>

            <h3 className="font-serif text-2xl font-medium text-[#2A1A1F]">
              Request Course Details
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#7A6A6E]">
              Share your contact details to confirm upcoming batch schedules,
              curriculum, and fees with our Khandari studio.
            </p>

            {whatsappHref ? (
              <div className="mt-6 rounded-2xl border border-[#E8D5B7] bg-[#FBF7F2] p-5 text-center">
                <CheckCircle2
                  className="mx-auto h-7 w-7 text-[#B76E79]"
                  aria-hidden="true"
                />
                <p className="mt-2 font-serif text-xl font-medium text-[#2A1A1F]">
                  Course Enquiry Ready
                </p>
                <p className="mt-1 text-xs text-[#7A6A6E]">
                  Continue on WhatsApp to receive confirmed fee &amp; batch
                  timings for {selectedCourse}.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Button
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="sm"
                  >
                    Message Studio on WhatsApp
                  </Button>
                  <button
                    type="button"
                    onClick={() => setWhatsappHref(null)}
                    className="text-xs font-medium text-[#7A6A6E] underline underline-offset-4"
                  >
                    Enquire about another course
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleAcademyEnquiry}
                noValidate
                className="mt-6 space-y-4"
              >
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="academy-hp">Leave empty</label>
                  <input
                    id="academy-hp"
                    type="text"
                    tabIndex={-1}
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div>
                  <label
                    htmlFor="academy-name"
                    className="mb-1.5 block text-xs font-medium text-[#2A1A1F]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="academy-name"
                    type="text"
                    required
                    placeholder="Full name"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="w-full rounded-2xl border border-[#E8D5B7] bg-[#FBF7F2]/60 px-4 py-3 text-sm text-[#2A1A1F] focus:border-[#B76E79] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="academy-phone"
                    className="mb-1.5 block text-xs font-medium text-[#2A1A1F]"
                  >
                    Phone / WhatsApp (10-digit) *
                  </label>
                  <input
                    id="academy-phone"
                    type="tel"
                    inputMode="numeric"
                    required
                    placeholder="e.g. 98765 43210"
                    value={studentPhone}
                    onChange={(e) => setStudentPhone(e.target.value)}
                    className="w-full rounded-2xl border border-[#E8D5B7] bg-[#FBF7F2]/60 px-4 py-3 text-sm text-[#2A1A1F] tabular-nums focus:border-[#B76E79] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="academy-course"
                    className="mb-1.5 block text-xs font-medium text-[#2A1A1F]"
                  >
                    Course Interest
                  </label>
                  <select
                    id="academy-course"
                    value={selectedCourse}
                    onChange={(e) => setSelectedCourse(e.target.value)}
                    className="w-full rounded-2xl border border-[#E8D5B7] bg-[#FBF7F2]/60 px-4 py-3 text-sm text-[#2A1A1F] focus:border-[#B76E79] focus:outline-none"
                  >
                    {SITE_CONFIG.academy.courses.map((c) => (
                      <option key={c.id} value={c.title}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>

                {error ? (
                  <p role="alert" className="text-xs text-[#9C5662]">
                    {error}
                  </p>
                ) : null}

                <Button type="submit" className="w-full">
                  Request Course Details
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
