export const USERNAME_REGEX = /^[A-Za-z][A-Za-z0-9_]{2,19}$/;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_REGEX = /^\+?[0-9\s\-()]{10,17}$/;
export const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;

export function validateUsername(value) {
  if (!value) {
    return "Username is required.";
  }

  if (!USERNAME_REGEX.test(value)) {
    return "Use 3-20 characters: letters, numbers, underscore.";
  }

  return "";
}

export function validateEmail(value) {
  if (!value) {
    return "Email is required.";
  }

  if (!EMAIL_REGEX.test(value)) {
    return "Enter a valid email address.";
  }

  return "";
}

export function validatePhone(value) {
  if (!value) {
    return "Phone number is required.";
  }

  if (!PHONE_REGEX.test(value)) {
    return "Enter a valid phone number.";
  }

  return "";
}

export function validatePassword(value) {
  if (!value) {
    return "Password is required.";
  }

  if (!PASSWORD_REGEX.test(value)) {
    return "Password must be 6+ chars with letters and numbers.";
  }

  return "";
}
