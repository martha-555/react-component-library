import type { RegisterOptions } from 'react-hook-form';
import type { SignUpFormValues } from './types';

type FieldRules = Record<
  keyof SignUpFormValues,
  RegisterOptions<SignUpFormValues>
>;

export const signUpRules: FieldRules = {
  username: {
    required: 'Username is required',
    minLength: { value: 3, message: 'At least 3 characters' },
  },
  email: {
    required: 'Email is required',
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: 'Invalid email format',
    },
  },
  password: {
    required: 'Password is required',
    minLength: { value: 8, message: 'At least 8 characters' },
  },
  age: {
    required: 'Age is required',
    min: { value: 18, message: 'Must be at least 18' },
    max: { value: 120, message: 'Must be under 120' },
  },
};
