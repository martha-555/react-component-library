import { useState, useCallback } from 'react';

export function usePasswordToggle(type: string) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const resolvedType = isPassword && showPassword ? 'text' : type;

  const togglePassword = useCallback(() => {
    setShowPassword((prev) => !prev);
  }, []);

  return { isPassword, showPassword, resolvedType, togglePassword };
}
