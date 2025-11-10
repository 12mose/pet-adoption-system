export const validateForm = (data) => {
  const errors = {};

  // Email validation
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Please enter a valid email address';
  }

  // Password validation
  if (data.password && !/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(data.password)) {
    errors.password = 'Password must be at least 8 characters with 1 uppercase, 1 number, and 1 special character';
  }

  // Phone validation
  if (data.phone && !/^\d{10,12}$/.test(data.phone)) {
    errors.phone = 'Phone must be 10-12 digits';
  }

  // Required fields
  if (data.name !== undefined && !data.name.trim()) {
    errors.name = 'Name is required';
  }

  // Image validation
  if (data.image) {
    const validTypes = ['image/jpeg', 'image/png'];
    if (!validTypes.includes(data.image.type)) {
      errors.image = 'Only JPEG/PNG images allowed';
    }
    if (data.image.size > 2 * 1024 * 1024) {
      errors.image = 'Image must be less than 2MB';
    }
  }

  return errors;
};

export const validateAdoptionForm = (data) => {
  const errors = {};
  
  if (!data.pet_id) {
    errors.pet_id = 'Please select a pet';
  }
  
  return errors;
};

export const validateDonationForm = (data) => {
  const errors = {};
  
  if (!data.amount || data.amount <= 0) {
    errors.amount = 'Please enter a valid amount';
  }
  
  if (!data.method) {
    errors.method = 'Please select a payment method';
  }
  
  return errors;
};

export const validateReviewForm = (data) => {
  const errors = {};
  
  if (!data.rating || data.rating < 1) {
    errors.rating = 'Please select a rating';
  }
  
  return errors;
};