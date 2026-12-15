/**
 * Validates and prepares a contact enquiry payload for future API or email service integration.
 * Because ShipXpress is currently a static frontend website, no backend request is executed here.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values) {
  const errors = {};

  if (!values.fullName || values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }

  if (!values.email || !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  const digits = (values.phone || "").replace(/\D/g, "");
  if (!values.phone || digits.length < 7) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!values.serviceType) {
    errors.serviceType = "Please select a service type.";
  }

  if (!values.message || values.message.trim().length < 10) {
    errors.message = "Please enter your shipment details (at least 10 characters).";
  }

  return errors;
}

/**
 * Isolated submission handler ready to be wired to a REST endpoint, Next.js Route Handler,
 * or email provider (e.g., Formspree / Resend / EmailJS) in the future.
 */
export async function submitContactEnquiry(formData) {
  const payload = {
    fullName: formData.fullName.trim(),
    email: formData.email.trim(),
    phone: formData.phone.trim(),
    serviceType: formData.serviceType,
    message: formData.message.trim(),
    submittedAt: new Date().toISOString(),
  };

  // Simulated short async boundary representing future API dispatch
  await new Promise((resolve) => setTimeout(resolve, 450));

  return {
    status: "prepared",
    mode: "static-preview",
    payload,
  };
}
