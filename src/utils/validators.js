export function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function validateRegister(values, existingUsers) {
  const errors = {};

  if (!values.name.trim()) errors.name = "Full name is required.";
  if (!values.email.trim()) errors.email = "Email is required.";
  else if (!isEmail(values.email)) errors.email = "Enter a valid email address.";
  else if (
    existingUsers.some(
      (user) => user.email.toLowerCase() === values.email.toLowerCase()
    )
  ) {
    errors.email = "An account with this email already exists.";
  }

  if (!values.password) errors.password = "Password is required.";
  else if (values.password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = "Confirm your password.";
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return errors;
}

export function validateLogin(values) {
  const errors = {};

  if (!values.email.trim()) errors.email = "Email is required.";
  else if (!isEmail(values.email)) errors.email = "Enter a valid email address.";

  if (!values.password) errors.password = "Password is required.";

  return errors;
}

export function validateProfile(values) {
  const errors = {};

  if (!values.name.trim()) errors.name = "Name is required.";
  if (!values.email.trim()) errors.email = "Email is required.";
  else if (!isEmail(values.email)) errors.email = "Enter a valid email address.";

  if (values.newPassword || values.confirmNewPassword) {
    if (values.newPassword.length < 8) {
      errors.newPassword = "Password must be at least 8 characters.";
    }
    if (values.newPassword !== values.confirmNewPassword) {
      errors.confirmNewPassword = "Passwords do not match.";
    }
  }

  return errors;
}
