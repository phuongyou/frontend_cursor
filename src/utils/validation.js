/**
 * Validation structure — prepared for full validation later.
 * Use with FormModal / controlled inputs.
 */

export const validationRules = {
  required: (value) => (value == null || String(value).trim() === '' ? 'Required' : null),
  minLength: (min) => (value) =>
    value != null && String(value).length < min ? `Min ${min} characters` : null,
  maxLength: (max) => (value) =>
    value != null && String(value).length > max ? `Max ${max} characters` : null,
  email: (value) => {
    if (value == null || value === '') return null;
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(value)) ? null : 'Invalid email';
  },
  number: (value) => {
    if (value == null || value === '') return null;
    return isNaN(Number(value)) ? 'Must be a number' : null;
  },
};

/** Run a list of validators; returns first error or null */
export function validate(value, validators) {
  if (!Array.isArray(validators)) return null;
  for (const fn of validators) {
    const err = typeof fn === 'function' ? fn(value) : null;
    if (err) return err;
  }
  return null;
}
