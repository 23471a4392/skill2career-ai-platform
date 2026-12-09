export function validateEmail(email: string): boolean {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  return re.test(String(email || '').trim().toLowerCase());
}

export function validatePassword(password: string): { isValid: boolean; message?: string } {
  if (!password || password.length < 6) {
    return { isValid: false, message: 'Password must be at least 6 characters long.' };
  }
  return { isValid: true };
}

export function validatePasswordStrength(password: string): {
  score: 0 | 1 | 2 | 3 | 4;
  label: 'Too Weak' | 'Fair' | 'Good' | 'Strong';
  suggestions: string[];
} {
  const pwd = password || '';
  const suggestions: string[] = [];
  let score = 0;

  if (pwd.length >= 8) score++;
  else suggestions.push('Use at least 8 characters');

  if (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd)) score++;
  else suggestions.push('Mix uppercase and lowercase letters');

  if (/\d/.test(pwd)) score++;
  else suggestions.push('Include at least one number');

  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  else suggestions.push('Add a special symbol (e.g. !@#$)');

  const label: 'Too Weak' | 'Fair' | 'Good' | 'Strong' =
    score <= 1 ? 'Too Weak' : score === 2 ? 'Fair' : score === 3 ? 'Good' : 'Strong';

  return { score: score as 0 | 1 | 2 | 3 | 4, label, suggestions };
}

export function validateRequired(value: string, fieldName: string): { isValid: boolean; message?: string } {
  if (!value || value.trim() === '') {
    return { isValid: false, message: `${fieldName} is required.` };
  }
  return { isValid: true };
}

export function validateGraduationYear(year: number): { isValid: boolean; message?: string } {
  const currentYear = new Date().getFullYear();
  if (!Number.isInteger(year) || year < 1980 || year > currentYear + 8) {
    return {
      isValid: false,
      message: `Graduation year must be between 1980 and ${currentYear + 8}.`,
    };
  }
  return { isValid: true };
}

export function validateUrl(url: string): boolean {
  if (!url || typeof url !== 'string') return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
