import { useForm } from 'react-hook-form';
import FormField from '../../../components/FormField';
import type { SignUpFormValues } from './types';
import { signUpRules } from './validation';
import useToast from '../../../components/Toast/hooks/useToast';

export default function SignUpForm() {
  const { control, handleSubmit } = useForm<SignUpFormValues>();
  const { addToast } = useToast();

  const onSubmit = (data: SignUpFormValues) => {
    addToast({
      message: `Welcome, ${data.username}!`,
      variant: 'success',
      duration: 3000,
      showCloseButton: true,
    });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full max-w-sm space-y-4 rounded-xl bg-white p-6 shadow-md"
    >
      <h1 className="text-xl font-semibold text-gray-900">Sign Up</h1>

      <FormField
        name="username"
        control={control}
        rules={signUpRules.username}
        label="Username"
        type="text"
        placeholder="johndoe"
        clearable
      />

      <FormField<SignUpFormValues>
        name="email"
        control={control}
        rules={signUpRules.email}
        label="Email"
        type="email"
        placeholder="john@example.com"
        clearable
      />

      <FormField<SignUpFormValues>
        name="password"
        control={control}
        rules={signUpRules.password}
        label="Password"
        type="password"
        placeholder="Min 8 characters"
      />

      <FormField<SignUpFormValues>
        name="age"
        control={control}
        rules={signUpRules.age}
        label="Age"
        type="number"
        placeholder="25"
      />

      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
      >
        Sign Up
      </button>
    </form>
  );
}
