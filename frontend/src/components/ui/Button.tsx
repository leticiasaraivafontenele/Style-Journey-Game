import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../../utils/styles';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'success';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-yellow-600 hover:bg-yellow-700',
  secondary: 'bg-amber-900 hover:bg-amber-700',
  danger: 'bg-red-700 hover:bg-red-600',
  success: 'bg-green-700 hover:bg-green-600',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-4 py-2',
  lg: 'px-6 py-3',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'text-white font-start font-bold rounded-md transition-colors duration-200 cursor-pointer',
        'disabled:bg-gray-400 disabled:cursor-not-allowed',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className,
      )}
      {...props}
    />
  );
}
