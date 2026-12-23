import { useState } from 'react';

const initialForm = {
  name: '',
  email: '',
  company: '',
  service: 'Custom Web Development',
  budget: '$5k – $15k',
  message: '',
};

/**
 * Controller hook for Contact form state, validation, and submission lifecycle.
 */
export function useContactController() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 15) {
      nextErrors.message = 'Tell us a bit about your project (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
    setFormData(initialForm);
  };

  const resetSubmission = () => setSubmitted(false);

  return {
    formData,
    errors,
    submitted,
    handleChange,
    handleSubmit,
    resetSubmission,
  };
}
