// Shared validation used by both the contact form and inquiry form
// before hitting the API routes. Keeping this in one file means the
// client-side check and the server-side check in the route handlers
// can both import the same rules instead of drifting apart.

export function validateContactForm(data) {
  const errors = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.message = "Message should be at least 10 characters.";
  }

  return { isValid: Object.keys(errors).length === 0, errors };
}

export function validateInquiryForm(data) {
  const errors = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  if (
    !data.phone &&
    (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
  ) {
    errors.contact = "Please provide a phone number or a valid email.";
  }

  if (!data.propertyId) {
    errors.propertyId = "Missing property reference.";
  }

  return { isValid: Object.keys(errors).length === 0, errors };
}
