"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Loader2,
  Package,
  Phone,
  RotateCcw,
} from "lucide-react";
import CountrySelect from "@/components/rate/CountrySelect";
import {
  DIMENSION_UNIT_LABEL,
  INITIAL_RATE_FORM_VALUES,
  PACKAGE_TYPE_OPTIONS,
  WEIGHT_UNIT_OPTIONS,
  submitRateQuoteRequest,
  validateRateForm,
} from "@/config/rateConfig";

export default function RateForm({ countries, phone, phoneHref }) {
  const [formValues, setFormValues] = useState(INITIAL_RATE_FORM_VALUES);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [quotePreview, setQuotePreview] = useState(null);

  const countryById = useMemo(
    () => new Map(countries.map((country) => [Number(country.id), country])),
    [countries]
  );

  const clearFieldError = (fieldName) => {
    if (!errors[fieldName]) return;
    setErrors((prev) => {
      const next = { ...prev };
      delete next[fieldName];
      return next;
    });
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    clearFieldError(name);
    if (errors.form) clearFieldError("form");
  };

  const handleCountryChange = (fieldName, countryId) => {
    setFormValues((prev) => ({ ...prev, [fieldName]: countryId }));
    clearFieldError(fieldName);
    if (errors.form) clearFieldError("form");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validateRateForm(formValues);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setQuotePreview(null);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const result = await submitRateQuoteRequest(formValues);
      setQuotePreview({
        payload: result.payload,
        shipperCountryName:
          countryById.get(Number(result.payload.shippper_country))?.name || "",
        receiverCountryName:
          countryById.get(Number(result.payload.receiver_country))?.name || "",
        packageLabel:
          PACKAGE_TYPE_OPTIONS.find(
            (opt) => opt.value === formValues.packageType
          )?.label || formValues.packageType,
      });
    } catch {
      setErrors({
        form: "Unable to calculate rates right now. Please try again or call our support team.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormValues(INITIAL_RATE_FORM_VALUES);
    setErrors({});
    setQuotePreview(null);
  };

  const inputBaseClass =
    "mt-1.5 w-full min-w-0 rounded-xl border bg-white px-4 py-3 text-sm text-[#0C1B2E] placeholder:text-slate-400 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-70";

  const getBorderClass = (hasError) =>
    hasError
      ? "border-red-400 focus:ring-red-200"
      : "border-slate-200 focus:border-[#FF5800] focus:ring-[#FF5800]/20";

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF5800]/10 text-[#FF5800]">
              <Calculator className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#0C1B2E]">
                Shipment Details
              </h2>
              <p className="text-sm text-slate-500">
                Enter origin, destination, and parcel specifications to compare rates.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            disabled={isSubmitting}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 transition-colors hover:border-[#0C1B2E] hover:text-[#0C1B2E] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Defaults</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-8">
          {errors.form && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errors.form}</span>
            </div>
          )}

          {/* Two-Column Desktop Layout */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {/* LEFT COLUMN: Shipper & Package Specs */}
            <div className="space-y-5">
              {/* 1. Shipper Zip Code */}
              <div>
                <label
                  htmlFor="shipperZip"
                  className="block text-sm font-semibold text-[#0C1B2E]"
                >
                  Shipper Zip Code <span className="text-[#FF5800]">*</span>
                </label>
                <input
                  id="shipperZip"
                  name="shipperZip"
                  type="text"
                  required
                  disabled={isSubmitting}
                  value={formValues.shipperZip}
                  onChange={handleInputChange}
                  placeholder="Enter Shipper Zip"
                  aria-invalid={Boolean(errors.shipperZip)}
                  className={`${inputBaseClass} ${getBorderClass(errors.shipperZip)}`}
                />
                {errors.shipperZip && (
                  <p className="mt-1.5 text-xs font-medium text-red-600">
                    {errors.shipperZip}
                  </p>
                )}
              </div>

              {/* 2. Shipper Country */}
              <CountrySelect
                id="shipperCountryId"
                label="Shipper Country"
                required
                countries={countries}
                value={formValues.shipperCountryId}
                onChange={(countryId) =>
                  handleCountryChange("shipperCountryId", countryId)
                }
                error={errors.shipperCountryId}
                disabled={isSubmitting}
              />

              {/* 3. Package Type */}
              <div>
                <label
                  htmlFor="packageType"
                  className="block text-sm font-semibold text-[#0C1B2E]"
                >
                  Package Type <span className="text-[#FF5800]">*</span>
                </label>
                <select
                  id="packageType"
                  name="packageType"
                  required
                  disabled={isSubmitting}
                  value={formValues.packageType}
                  onChange={handleInputChange}
                  aria-invalid={Boolean(errors.packageType)}
                  className={`${inputBaseClass} ${getBorderClass(errors.packageType)}`}
                >
                  {PACKAGE_TYPE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                {errors.packageType && (
                  <p className="mt-1.5 text-xs font-medium text-red-600">
                    {errors.packageType}
                  </p>
                )}
              </div>

              {/* 4. Weight (Numeric input + Unit dropdown in same row) */}
              <div>
                <label
                  htmlFor="weight"
                  className="block text-sm font-semibold text-[#0C1B2E]"
                >
                  Weight <span className="text-[#FF5800]">*</span>
                </label>
                <div className="mt-1.5 grid grid-cols-[minmax(0,1fr)_110px] gap-3 sm:grid-cols-[minmax(0,1fr)_130px]">
                  <div>
                    <input
                      id="weight"
                      name="weight"
                      type="number"
                      min="0"
                      step="any"
                      required
                      disabled={isSubmitting}
                      value={formValues.weight}
                      onChange={handleInputChange}
                      placeholder="15"
                      aria-invalid={Boolean(errors.weight)}
                      className={`w-full min-w-0 rounded-xl border bg-white px-4 py-3 text-sm text-[#0C1B2E] placeholder:text-slate-400 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-70 ${getBorderClass(
                        errors.weight
                      )}`}
                    />
                  </div>
                  <div>
                    <select
                      id="weightUnit"
                      name="weightUnit"
                      aria-label="Weight unit"
                      required
                      disabled={isSubmitting}
                      value={formValues.weightUnit}
                      onChange={handleInputChange}
                      aria-invalid={Boolean(errors.weightUnit)}
                      className={`w-full min-w-0 rounded-xl border bg-white px-3 py-3 text-sm text-[#0C1B2E] focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-70 ${getBorderClass(
                        errors.weightUnit
                      )}`}
                    >
                      {WEIGHT_UNIT_OPTIONS.map((unit) => (
                        <option key={unit.value} value={unit.value}>
                          {unit.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                {(errors.weight || errors.weightUnit) && (
                  <p className="mt-1.5 text-xs font-medium text-red-600">
                    {errors.weight || errors.weightUnit}
                  </p>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN: Receiver & Dimensions */}
            <div className="space-y-5">
              {/* 1. Receiver Zip Code */}
              <div>
                <label
                  htmlFor="receiverZip"
                  className="block text-sm font-semibold text-[#0C1B2E]"
                >
                  Receiver Zip Code <span className="text-[#FF5800]">*</span>
                </label>
                <input
                  id="receiverZip"
                  name="receiverZip"
                  type="text"
                  required
                  disabled={isSubmitting}
                  value={formValues.receiverZip}
                  onChange={handleInputChange}
                  placeholder="Enter Receiver Zip"
                  aria-invalid={Boolean(errors.receiverZip)}
                  className={`${inputBaseClass} ${getBorderClass(errors.receiverZip)}`}
                />
                {errors.receiverZip && (
                  <p className="mt-1.5 text-xs font-medium text-red-600">
                    {errors.receiverZip}
                  </p>
                )}
              </div>

              {/* 2. Receiver Country */}
              <CountrySelect
                id="receiverCountryId"
                label="Receiver Country"
                required
                countries={countries}
                value={formValues.receiverCountryId}
                onChange={(countryId) =>
                  handleCountryChange("receiverCountryId", countryId)
                }
                error={errors.receiverCountryId}
                disabled={isSubmitting}
              />

              {/* 3. Dimensions (Inch) - Length, Width, Height in same row */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="block text-sm font-semibold text-[#0C1B2E]">
                    Dimensions <span className="text-[#FF5800]">*</span>
                  </span>
                  <span className="rounded-md bg-[#F4F7FB] px-2 py-0.5 text-xs font-semibold text-slate-600 ring-1 ring-slate-200/80">
                    {DIMENSION_UNIT_LABEL}
                  </span>
                </div>

                <div className="mt-1.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="length"
                      className="mb-1 block text-xs font-medium text-slate-500"
                    >
                      Length ({DIMENSION_UNIT_LABEL})
                    </label>
                    <input
                      id="length"
                      name="length"
                      type="number"
                      min="0"
                      step="any"
                      required
                      disabled={isSubmitting}
                      value={formValues.length}
                      onChange={handleInputChange}
                      placeholder="Length"
                      aria-invalid={Boolean(errors.length)}
                      className={`w-full min-w-0 rounded-xl border bg-white px-4 py-3 text-sm text-[#0C1B2E] placeholder:text-slate-400 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-70 ${getBorderClass(
                        errors.length
                      )}`}
                    />
                    {errors.length && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.length}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="width"
                      className="mb-1 block text-xs font-medium text-slate-500"
                    >
                      Width ({DIMENSION_UNIT_LABEL})
                    </label>
                    <input
                      id="width"
                      name="width"
                      type="number"
                      min="0"
                      step="any"
                      required
                      disabled={isSubmitting}
                      value={formValues.width}
                      onChange={handleInputChange}
                      placeholder="Width"
                      aria-invalid={Boolean(errors.width)}
                      className={`w-full min-w-0 rounded-xl border bg-white px-4 py-3 text-sm text-[#0C1B2E] placeholder:text-slate-400 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-70 ${getBorderClass(
                        errors.width
                      )}`}
                    />
                    {errors.width && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.width}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="height"
                      className="mb-1 block text-xs font-medium text-slate-500"
                    >
                      Height ({DIMENSION_UNIT_LABEL})
                    </label>
                    <input
                      id="height"
                      name="height"
                      type="number"
                      min="0"
                      step="any"
                      required
                      disabled={isSubmitting}
                      value={formValues.height}
                      onChange={handleInputChange}
                      placeholder="Height"
                      aria-invalid={Boolean(errors.height)}
                      className={`w-full min-w-0 rounded-xl border bg-white px-4 py-3 text-sm text-[#0C1B2E] placeholder:text-slate-400 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-70 ${getBorderClass(
                        errors.height
                      )}`}
                    />
                    {errors.height && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.height}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Centered Submit Button */}
          <div className="flex justify-center pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5800] px-8 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#FF5800]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E04B00] hover:shadow-lg hover:shadow-[#FF5800]/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5800] focus-visible:ring-offset-2 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:min-w-[210px]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Getting Rates...</span>
                </>
              ) : (
                <>
                  <span>Get Rates</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Temporary Frontend Response / API-Ready Payload Preview */}
      {quotePreview && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-lg shadow-slate-900/5 sm:p-8"
        >
          <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#0C1B2E]">
                  Rate Request Ready
                </h3>
                <p className="mt-0.5 text-sm text-slate-600">
                  Live affiliate rate integration is pending. Your shipment details
                  have been validated and formatted below.
                </p>
              </div>
            </div>

            {phone && phoneHref && (
              <a
                href={phoneHref}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#0C1B2E] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#FF5800]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call {phone}</span>
              </a>
            )}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-[#F4F7FB] p-5 lg:col-span-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF5800]">
                <Package className="h-4 w-4" />
                <span>Shipment Summary</span>
              </div>
              <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium text-slate-500">Origin</dt>
                  <dd className="mt-0.5 font-semibold text-[#0C1B2E]">
                    {quotePreview.payload.shipper_zip} —{" "}
                    {quotePreview.shipperCountryName}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500">
                    Destination
                  </dt>
                  <dd className="mt-0.5 font-semibold text-[#0C1B2E]">
                    {quotePreview.payload.receiver_zip} —{" "}
                    {quotePreview.receiverCountryName}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500">
                    Package Type
                  </dt>
                  <dd className="mt-0.5 font-semibold text-[#0C1B2E]">
                    {quotePreview.packageLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500">Weight</dt>
                  <dd className="mt-0.5 font-semibold text-[#0C1B2E]">
                    {quotePreview.payload.weight}{" "}
                    {quotePreview.payload.weight_type}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-medium text-slate-500">
                    Dimensions ({DIMENSION_UNIT_LABEL})
                  </dt>
                  <dd className="mt-0.5 font-semibold text-[#0C1B2E]">
                    {quotePreview.payload.length} × {quotePreview.payload.width}{" "}
                    × {quotePreview.payload.height} {DIMENSION_UNIT_LABEL}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#0C1B2E] p-5 text-white lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FF7A33]">
                Prepared API Request Payload
              </p>
              <pre className="mt-3 overflow-x-auto text-xs leading-relaxed text-slate-200">
                {JSON.stringify(quotePreview.payload, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
