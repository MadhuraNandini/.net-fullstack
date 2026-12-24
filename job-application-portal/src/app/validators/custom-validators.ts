import {
  AbstractControl,
  ValidationErrors,
  ValidatorFn
} from '@angular/forms';

// Name Validator
export function nameValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;

    if (!value) return null;

    const valid = /^[A-Za-z ]+$/.test(value) && value.trim().length > 0;

    return valid ? null : { invalidName: true };
  };
}

// Email Domain Validator
export function emailDomainValidator(
  domains: string[]
): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;

    if (!value) return null;

    const domain = value.split('@')[1]?.toLowerCase();

    return domains.includes(domain)
      ? null
      : { invalidDomain: true };
  };
}

// Password Strength Validator
export function passwordStrengthValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value || '';

    if (!value) return null;

    const errors = {
      uppercase: !/[A-Z]/.test(value),
      lowercase: !/[a-z]/.test(value),
      number: !/[0-9]/.test(value),
      special: !/[^A-Za-z0-9]/.test(value),
      whitespace: /\s/.test(value)
    };

    return Object.values(errors).some(Boolean)
      ? { passwordStrength: errors }
      : null;
  };
}

// Password Match Validator
export function passwordMatchValidator(
  control: AbstractControl
): ValidationErrors | null {
  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;

  if (!password || !confirmPassword) return null;

  return password === confirmPassword
    ? null
    : { passwordMismatch: true };
}

// Minimum Age Validator
export function minimumAgeValidator(minimumAge: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;

    const dob = new Date(control.value);
    const today = new Date();

    if (isNaN(dob.getTime()) || dob > today) {
      return { invalidDate: true };
    }

    let age = today.getFullYear() - dob.getFullYear();

    const monthDifference = today.getMonth() - dob.getMonth();

    if (
      monthDifference < 0 ||
      (monthDifference === 0 && today.getDate() < dob.getDate())
    ) {
      age--;
    }

    return age >= minimumAge
      ? null
      : { minimumAge: true };
  };
}

// Username Validator
export function usernameValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;

    if (!value) return null;

    return /^[A-Za-z][A-Za-z0-9_]*$/.test(value)
      ? null
      : { invalidUsername: true };
  };
}