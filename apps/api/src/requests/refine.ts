// Zod Refine
export const refineConfirmPasswordMatch = (data: any) =>
  data.password === data.confirmPassword;

export const refineConfirmPhoneNumber = (data: any) => {
  if (!data.phone) return true; // Si pas de téléphone, c'est valide (car optionnel)

  // Regex pour le format (000)000-0000
  const phoneRegex = /^\(\d{3}\)\s?\d{3}-\d{4}$/;
  const cleanedPhone = data.phone.trim();

  return phoneRegex.test(cleanedPhone);
};

export const refineFieldMinimumUpdate = (data: any) => {
  // Au moins un champ à mettre à jour doit être présent
  const { id, ...updateData } = data;
  return Object.keys(updateData).length > 0;
};
