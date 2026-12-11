import { useState } from 'react';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';

export default function AuthForms() {
  const [isRegisterMode, setIsRegisterMode] = useState(false);

  return isRegisterMode ? (
    <RegisterForm onSwitchToLogin={() => setIsRegisterMode(false)} />
  ) : (
    <LoginForm onSwitchToRegister={() => setIsRegisterMode(true)} />
  );
}
