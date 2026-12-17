/**
 * Centralized configuration and API-ready payload helpers for the Rate & Transit Times form.
 */

export const RATE_PAGE_COPY = {
  seo: {
    title: "Rate & Transit Times | ShipXpress Courier Services",
    description:
      "Compare shipping rates and transit times across ShipXpress service affiliates for domestic and international packages.",
  },
  eyebrow: "Shipping Calculator",
  heading: "Rate and Transit Times",
  description:
    "We help you choose the best deal for your package! Compare the shipping rates and transit times across our service affiliates. Simply enter the details and get all the information you need.",
  bannerImage: "/images/service-express.jpg",
  bannerImageAlt: "ShipXpress courier packages prepared for rate calculation and dispatch",
};

/**
 * Package type options and their backend ID mapping.
 * Package maps to 2 per supplied API sample; Document ID is configurable when confirmed by backend.
 */
export const PACKAGE_TYPE_OPTIONS = [
  { value: "package", label: "Package", apiValue: 2 },
  { value: "document", label: "Document", apiValue: 1 },
];

export const WEIGHT_UNIT_OPTIONS = [
  { value: "Lbs", label: "Lbs" },
  { value: "kg", label: "kg" },
];

export const DIMENSION_UNIT_LABEL = "Inch";

export const DEFAULT_COUNTRY_ID = 38; // Canada

export const INITIAL_RATE_FORM_VALUES = {
  shipperZip: "A4TM7R",
  shipperCountryId: DEFAULT_COUNTRY_ID,
  packageType: "package",
  weight: "15",
  weightUnit: "kg",
  receiverZip: "L4TM7R",
  receiverCountryId: DEFAULT_COUNTRY_ID,
  length: "15",
  width: "15",
  height: "40",
};

const PACKAGE_TYPE_MAP = Object.fromEntries(
  PACKAGE_TYPE_OPTIONS.map((option) => [option.value, option.apiValue])
);

/**
 * Validates Rate & Transit Times form values and returns a map of field-level error messages.
 */
export function validateRateForm(values) {
  const errors = {};

  if (!values.shipperZip || !values.shipperZip.trim()) {
    errors.shipperZip = "Shipper Zip Code is required.";
  }

  if (!values.receiverZip || !values.receiverZip.trim()) {
    errors.receiverZip = "Receiver Zip Code is required.";
  }

  if (!values.shipperCountryId) {
    errors.shipperCountryId = "Please select a Shipper Country.";
  }

  if (!values.receiverCountryId) {
    errors.receiverCountryId = "Please select a Receiver Country.";
  }

  if (!values.packageType || PACKAGE_TYPE_MAP[values.packageType] === undefined) {
    errors.packageType = "Please select a Package Type.";
  }

  const weightNumber = Number(values.weight);
  if (values.weight === "" || Number.isNaN(weightNumber) || weightNumber <= 0) {
    errors.weight = "Weight must be greater than zero.";
  }

  if (!values.weightUnit) {
    errors.weightUnit = "Please select a weight unit.";
  }

  const dimensionFields = [
    { key: "length", label: "Length" },
    { key: "width", label: "Width" },
    { key: "height", label: "Height" },
  ];

  for (const field of dimensionFields) {
    const rawValue = values[field.key];
    const numericValue = Number(rawValue);
    if (rawValue === "" || Number.isNaN(numericValue) || numericValue <= 0) {
      errors[field.key] = `${field.label} must be a positive number.`;
    }
  }

  return errors;
}

/**
 * Builds the backend-ready rate request payload from form state.
 * Preserves exact backend field names including `shippper_country`.
 */
export function buildRatePayload(values) {
  return {
    shipper_zip: values.shipperZip.trim(),
    shippper_country: Number(values.shipperCountryId),
    shipper_pkg: PACKAGE_TYPE_MAP[values.packageType],
    weight: Number(values.weight),
    weight_type: values.weightUnit,
    receiver_zip: values.receiverZip.trim(),
    receiver_country: Number(values.receiverCountryId),
    length: Number(values.length),
    width: Number(values.width),
    height: Number(values.height),
  };
}

/**
 * Isolated submission handler ready to be connected to a live courier rate endpoint in the future.
 */
export async function submitRateQuoteRequest(values) {
  const payload = buildRatePayload(values);

  // Simulated short async boundary representing future affiliate rate API lookup
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    status: "prepared",
    mode: "frontend-preview",
    payload,
  };
}
