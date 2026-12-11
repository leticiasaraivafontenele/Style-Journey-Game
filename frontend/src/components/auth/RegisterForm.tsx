import type { FormEvent } from 'react';
import { useRegister } from '../../hooks/useRegister';
import { messages } from '../../locale/pt-BR';
import AvatarSelector from '../avatar/AvatarSelector';
import Button from '../ui/Button';
import FormError from '../ui/FormError';
import TextField from '../ui/TextField';

const { fields, register } = messages.auth;

interface RegisterFormProps {
  onSwitchToLogin: () => void;
}

export default function RegisterForm({ onSwitchToLogin }: RegisterFormProps) {
  const { values, error, isLoading, setField, resetForm, handleRegister } = useRegister();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (await handleRegister()) onSwitchToLogin();
  };

  const handleSwitch = () => {
    resetForm();
    onSwitchToLogin();
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <h2 className="text-4xl font-black font-start text-amber-900">{register.title}</h2>

      <form onSubmit={handleSubmit} className="w-full space-y-2 p-6">
        <div className="flex w-full items-center">
          <div className="w-full flex flex-col gap-3">
            <TextField
              id="register-username"
              autoComplete="username"
              label={fields.usernameLabel}
              placeholder={fields.usernamePlaceholder}
              value={values.username}
              onChange={(value) => setField('username', value)}
              disabled={isLoading}
            />
            <TextField
              id="register-email"
              type="email"
              autoComplete="email"
              label={fields.emailLabel}
              placeholder={fields.emailPlaceholder}
              value={values.email}
              onChange={(value) => setField('email', value)}
              disabled={isLoading}
            />
            <TextField
              id="register-password"
              type="password"
              autoComplete="new-password"
              label={fields.passwordLabel}
              placeholder={fields.passwordPlaceholder}
              value={values.password}
              onChange={(value) => setField('password', value)}
              disabled={isLoading}
            />
            <TextField
              id="register-confirm-password"
              type="password"
              autoComplete="new-password"
              label={register.confirmPasswordLabel}
              placeholder={register.confirmPasswordPlaceholder}
              value={values.confirmPassword}
              onChange={(value) => setField('confirmPassword', value)}
              disabled={isLoading}
            />
          </div>

          <AvatarSelector
            selectedAvatarId={values.avatarId}
            onAvatarSelect={(avatarId) => setField('avatarId', avatarId)}
            disabled={isLoading}
          />
        </div>

        <FormError message={error} />

        <div className="flex flex-col mt-2 gap-3 w-full items-center">
          <Button type="submit" className="w-60" disabled={isLoading}>
            {isLoading ? register.submitting : register.submit}
          </Button>
          <Button variant="secondary" className="w-60" onClick={handleSwitch} disabled={isLoading}>
            {register.switchToLogin}
          </Button>
        </div>
      </form>
    </div>
  );
}
