import type { FormEvent } from 'react';
import { useLogin } from '../../hooks/useLogin';
import { messages } from '../../locale/pt-BR';
import Button from '../ui/Button';
import FormError from '../ui/FormError';
import TextField from '../ui/TextField';

const { fields, login } = messages.auth;

interface LoginFormProps {
  onSwitchToRegister: () => void;
}

export default function LoginForm({ onSwitchToRegister }: LoginFormProps) {
  const { email, password, error, isLoading, setEmail, setPassword, handleLogin } = useLogin();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void handleLogin();
  };

  return (
    <div className="w-full flex flex-col items-center justify-center px-6 py-4">
      <h2 className="text-4xl font-black font-start mb-10 text-amber-900">{login.title}</h2>

      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-5">
        <TextField
          id="login-email"
          type="email"
          autoComplete="email"
          label={fields.emailLabel}
          placeholder={fields.emailPlaceholder}
          value={email}
          onChange={setEmail}
          disabled={isLoading}
        />
        <TextField
          id="login-password"
          type="password"
          autoComplete="current-password"
          label={fields.passwordLabel}
          placeholder={fields.passwordPlaceholder}
          value={password}
          onChange={setPassword}
          disabled={isLoading}
        />

        <FormError message={error} />

        <div className="w-full flex flex-col items-center gap-3">
          <Button type="submit" className="w-60" disabled={isLoading}>
            {isLoading ? login.submitting : login.submit}
          </Button>
          <Button variant="secondary" className="w-60" onClick={onSwitchToRegister} disabled={isLoading}>
            {login.switchToRegister}
          </Button>
        </div>
      </form>
    </div>
  );
}
