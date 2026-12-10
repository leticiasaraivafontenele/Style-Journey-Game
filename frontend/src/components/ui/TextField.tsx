import type { InputHTMLAttributes } from 'react';

interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  id: string;
  label: string;
  hint?: string;
  onChange: (value: string) => void;
}

export default function TextField({ id, label, hint, onChange, type = 'text', ...props }: TextFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-base font-medium text-black mb-1">
        {label} {hint && <span className="text-gray-500 text-sm">{hint}</span>}
      </label>
      <input
        id={id}
        type={type}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 border border-black rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-black"
        {...props}
      />
    </div>
  );
}
