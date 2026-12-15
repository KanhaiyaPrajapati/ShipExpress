"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { submitContactEnquiry, validateContactForm } from "@/utils/contactHandler";

export default function ContactForm({ serviceOptions, phone, phoneHref }) {
  const searchParams = useSearchParams();
  const paramService = searchParams.get("service");
  const validValues = serviceOptions.map((opt) => opt.value);
  const initialService = validValues.includes(paramService)
    ? paramService
    : serviceOptions[0]?.value || "Domestic";

  const [formValues, setFormValues] = useState({
    fullName: "",
    email: "",
    phone: "",
    serviceType: initialService,
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateContactForm(formValues);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const result = await submitContactEnquiry(formValues);
      setSubmissionResult(result.payload);
      setFormValues({
        fullName: "",
        email: "",
        phone: "",
        serviceType: initialService,
        message: "",
      });
    } catch {
      setErrors({
        form: "Unable to process your enquiry right now. Please call us directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmissionResult(null);
    setErrors({});
  };

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-10">
      {submissionResult ? (
        <div role="status" aria-live="polite" className="py-6 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h2 className="mt-5 text-2xl font-bold text-[#0C1B2E]">
            Enquiry Details Prepared
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">
            Thank you,{" "}
            <span className="font-semibold text-[#0C1B2E]">
              {submissionResult.fullName}
            </span>
            . Your{" "}
            <span className="font-semibold text-[#FF5800]">
              {submissionResult.serviceType}
            </span>{" "}
            enquiry has been validated and prepared. Because this is a static
            website preview without a live email backend, please also reach us
            directly at{" "}
            <a href={phoneHref} className="font-semibold text-[#0C1B2E] underline">
              {phone}
            </a>{" "}
            for immediate assistance.
          </p>

          <div className="mx-auto mt-6 max-w-md rounded-2xl border border-slate-200 bg-[#F4F7FB] p-4 text-left text-xs text-slate-600">
            <p>
              <span className="font-semibold text-[#0C1B2E]">Email:</span>{" "}
              {submissionResult.email}
            </p>
            <p className="mt-1">
              <span className="font-semibold text-[#0C1B2E]">Phone:</span>{" "}
              {submissionResult.phone}
            </p>
            <p className="mt-1">
              <span className="font-semibold text-[#0C1B2E]">Service:</span>{" "}
              {submissionResult.serviceType}
            </p>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#0C1B2E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#FF5800]"
          >
            Send Another Enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <h2 className="text-xl font-bold text-[#0C1B2E]">
              Send Us a Shipping Enquiry
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Share your details and shipment needs below.
            </p>
          </div>

          {errors.form && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errors.form}</span>
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="fullName"
                className="block text-sm font-semibold text-[#0C1B2E]"
              >
                Full Name <span className="text-[#FF5800]">*</span>
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                value={formValues.fullName}
                onChange={handleChange}
                placeholder="John Carter"
                aria-invalid={Boolean(errors.fullName)}
                className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-[#0C1B2E] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  errors.fullName
                    ? "border-red-400 focus:ring-red-200"
                    : "border-slate-200 focus:border-[#FF5800] focus:ring-[#FF5800]/20"
                }`}
              />
              {errors.fullName && (
                <p className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-[#0C1B2E]"
              >
                Email Address <span className="text-[#FF5800]">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formValues.email}
                onChange={handleChange}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-[#0C1B2E] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  errors.email
                    ? "border-red-400 focus:ring-red-200"
                    : "border-slate-200 focus:border-[#FF5800] focus:ring-[#FF5800]/20"
                }`}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-semibold text-[#0C1B2E]"
              >
                Phone Number <span className="text-[#FF5800]">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                value={formValues.phone}
                onChange={handleChange}
                placeholder={phone}
                aria-invalid={Boolean(errors.phone)}
                className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-[#0C1B2E] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  errors.phone
                    ? "border-red-400 focus:ring-red-200"
                    : "border-slate-200 focus:border-[#FF5800] focus:ring-[#FF5800]/20"
                }`}
              />
              {errors.phone && (
                <p className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="serviceType"
                className="block text-sm font-semibold text-[#0C1B2E]"
              >
                Service Type <span className="text-[#FF5800]">*</span>
              </label>
              <select
                id="serviceType"
                name="serviceType"
                required
                value={formValues.serviceType}
                onChange={handleChange}
                aria-invalid={Boolean(errors.serviceType)}
                className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#0C1B2E] focus:outline-none focus:ring-2 ${
                  errors.serviceType
                    ? "border-red-400 focus:ring-red-200"
                    : "border-slate-200 focus:border-[#FF5800] focus:ring-[#FF5800]/20"
                }`}
              >
                {serviceOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.serviceType && (
                <p className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.serviceType}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm font-semibold text-[#0C1B2E]"
            >
              Message <span className="text-[#FF5800]">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              value={formValues.message}
              onChange={handleChange}
              placeholder="Tell us about your destination, package details, and shipping needs..."
              aria-invalid={Boolean(errors.message)}
              className={`mt-1.5 w-full resize-y rounded-xl border px-4 py-3 text-sm text-[#0C1B2E] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                errors.message
                  ? "border-red-400 focus:ring-red-200"
                  : "border-slate-200 focus:border-[#FF5800] focus:ring-[#FF5800]/20"
              }`}
            />
            {errors.message && (
              <p className="mt-1.5 text-xs font-medium text-red-600">
                {errors.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5800] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#FF5800]/20 transition-all duration-200 hover:bg-[#E04B00] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:min-w-[200px]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Preparing Enquiry...</span>
              </>
            ) : (
              <>
                <span>Submit Enquiry</span>
                <Send className="h-4 w-4" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
