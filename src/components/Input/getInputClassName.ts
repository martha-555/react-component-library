import { twMerge } from 'tailwind-merge';

interface ClassNameParams {
  error?: string;
  isPassword: boolean;
  clearable: boolean;
  hasValue: boolean;
}

export const getInputClassName = ({
  error,
  isPassword,
  clearable,
  hasValue,
}: ClassNameParams) => {
  const base =
    'w-full rounded-lg border bg-white px-3 py-2 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500';

  const borderColor = error
    ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
    : 'border-gray-300';

  const padding =
    isPassword && clearable && hasValue
      ? 'pr-16'
      : isPassword || (clearable && hasValue)
        ? 'pr-10'
        : '';

  return twMerge(base, borderColor, padding);
};
