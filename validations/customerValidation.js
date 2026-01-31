export const validateCustomer = (data) => {
  const full_name = data.full_name;
  const email = data.email;
  const phone = data.phone;

  // Check required fields
  if (!full_name || !email || !phone) {
    return 'All fields are required';
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return 'Invalid email format';
  }

  // Phone validation
  if (phone.length < 10) {
    return 'Invalid phone number';
  }

  return null;
};