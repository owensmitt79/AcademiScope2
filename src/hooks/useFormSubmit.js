import { useState, useCallback } from 'react';
import { submitContact, isValidEmail } from '../utils/api';

export function useFormSubmit(formName, options = {}) {
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const validate = useCallback(
    (data, rules) => {
      const next = {};
      rules.forEach(({ name, required, type, message }) => {
        const val = data[name];
        if (required && (val === undefined || val === null || String(val).trim() === '')) {
          next[name] = message || 'This field is required.';
        }
        if (type === 'email' && val && !isValidEmail(val)) {
          next[name] = 'Please enter a valid email address.';
        }
        if (type === 'checkbox' && required && !val) {
          next[name] = message || 'This field is required.';
        }
        if (type === 'file' && required && (!val || !val.length)) {
          next[name] = 'Please upload a file.';
        }
      });
      setErrors(next);
      return Object.keys(next).length === 0;
    },
    []
  );

  const handleSubmit = useCallback(
    async (e, data, rules) => {
      e.preventDefault();
      setSuccess('');
      if (!validate(data, rules)) return false;

      setSubmitting(true);
      const result = await submitContact(formName, data);
      setSubmitting(false);
      setSuccess(result.message || options.successMessage);
      setTimeout(() => setSuccess(''), 8000);
      return true;
    },
    [formName, options.successMessage, validate]
  );

  const clearErrors = () => setErrors({});

  return { errors, success, submitting, handleSubmit, clearErrors, setSuccess };
}
