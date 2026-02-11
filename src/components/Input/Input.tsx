import { forwardRef, type InputHTMLAttributes } from 'react';

import { usePasswordToggle } from './usePasswordToggle';
import { getInputClassName } from './getInputClassName';
import { twMerge } from 'tailwind-merge';
import CloseIcon from '../../assets/icons/close.svg?react';
import EyeIcon from '../../assets/icons/eye.svg?react';
import EyeOffIcon from '../../assets/icons/eye-off.svg?react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  label?: string;
  clearable?: boolean;
  onClear?: () => void;
}

const Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  const {
    label,
    type = 'text',
    clearable = false,
    error,
    className,
    value,
    id,
    disabled,
    onClear,
    ...rest
  } = props;

  const { isPassword, showPassword, resolvedType, togglePassword } =
    usePasswordToggle(type);

  const inputId = id ?? label;
  const hasValue = value != null && String(value).length > 0;

  return (
    <div className={twMerge('flex flex-col gap-1.5', className)}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          ref={ref}
          id={inputId}
          type={resolvedType}
          value={value}
          disabled={disabled}
          className={getInputClassName({
            error,
            isPassword,
            clearable,
            hasValue,
          })}
          {...rest}
        />
        <div className="absolute inset-y-0 right-0 flex items-center gap-0.5 pr-2">
          {clearable && hasValue && !disabled && (
            <button
              type="button"
              onClick={onClear}
              className="rounded p-0.5 text-gray-400 transition-colors hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          )}

          {isPassword && (
            <button
              type="button"
              onClick={togglePassword}
              className="rounded p-0.5 text-gray-400 transition-colors hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            >
              {showPassword ? (
                <EyeOffIcon className="h-5 w-5" />
              ) : (
                <EyeIcon className="h-5 w-5" />
              )}
            </button>
          )}
        </div>
      </div>
      {error && (
        <p className="text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});
Input.displayName = 'Input';

export default Input;
