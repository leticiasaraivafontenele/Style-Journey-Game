import type { FormEvent } from 'react';
import { useEditProfile } from '../../hooks/useEditProfile';
import { messages } from '../../locale/pt-BR';
import AvatarSelector from '../avatar/AvatarSelector';
import Button from '../ui/Button';
import FormError from '../ui/FormError';
import TextField from '../ui/TextField';

const { fields } = messages.auth;
const { profile } = messages;

interface EditProfileFormProps {
  onSuccess: () => void;
  onRequestDelete: () => void;
}

export default function EditProfileForm({ onSuccess, onRequestDelete }: EditProfileFormProps) {
  const { values, error, isLoading, isFetching, setField, handleUpdate } = useEditProfile();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (await handleUpdate()) onSuccess();
  };

  if (isFetching) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <p className="text-amber-900 font-start font-bold text-lg">{messages.common.loading}</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <h2 className="text-4xl font-black font-start text-amber-900">{profile.title}</h2>

      <form onSubmit={handleSubmit} className="w-full space-y-2 p-6">
        <div className="flex w-full items-center">
          <div className="w-full flex flex-col gap-4">
            <TextField
              id="edit-username"
              autoComplete="username"
              label={fields.usernameLabel}
              placeholder={fields.usernamePlaceholder}
              value={values.username}
              onChange={(value) => setField('username', value)}
              disabled={isLoading}
            />
            <TextField
              id="edit-email"
              type="email"
              autoComplete="email"
              label={fields.emailLabel}
              placeholder={fields.emailPlaceholder}
              value={values.email}
              onChange={(value) => setField('email', value)}
              disabled={isLoading}
            />
            <TextField
              id="edit-password"
              type="password"
              autoComplete="new-password"
              label={profile.newPasswordLabel}
              hint={profile.newPasswordHint}
              placeholder={profile.newPasswordPlaceholder}
              value={values.password}
              onChange={(value) => setField('password', value)}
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

        <div className="flex flex-col mt-4 gap-3 w-full items-center">
          <Button type="submit" className="w-70 text-sm" disabled={isLoading}>
            {isLoading ? profile.saving : profile.save}
          </Button>
          <Button variant="danger" className="w-70 text-sm" onClick={onRequestDelete} disabled={isLoading}>
            {profile.delete}
          </Button>
        </div>
      </form>
    </div>
  );
}
