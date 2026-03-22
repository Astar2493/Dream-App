// utils/validation.ts

/**
 * Vérifie que la chaîne respecte le format JJ/MM/AAAA HH:mm
 */
export const isValidDateTime = (value: string): boolean => {
  const regex =
    /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4} ([01][0-9]|2[0-3]):([0-5][0-9])$/;
  return regex.test(value);
};
