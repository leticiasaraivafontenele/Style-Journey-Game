import { useState } from 'react';
import { useNavigate } from 'react-router';
import { logoOutlineImage } from '../assets';
import EditProfileForm from '../components/auth/EditProfileForm';
import AvatarPlate from '../components/avatar/AvatarPlate';
import MapBackground from '../components/map/MapBackground';
import ModalConfirm from '../components/modal/ModalConfirm';
import ModalPaper from '../components/modal/ModalPaper';
import ModalScroll from '../components/modal/ModalScroll';
import Button from '../components/ui/Button';
import { LAST_PHASE_ID, MODULE_1, findModuleByPhase } from '../constants/modules';
import { phasePath } from '../constants/routes';
import { useAccountActions } from '../hooks/useAccountActions';
import { useAuth } from '../hooks/useAuth';
import { messages } from '../locale/pt-BR';

type ActiveModal = 'none' | 'settings' | 'editProfile' | 'about';
type ConfirmAction = 'logout' | 'delete' | null;

const { settings, about, logout, deleteAccount } = messages.map;

export default function MapPage() {
  const navigate = useNavigate();
  const { username, avatarId, level, hasSeenIntro, markIntroSeen } = useAuth();
  const { isProcessing, handleLogout, handleDeleteAccount } = useAccountActions();
  const [activeModal, setActiveModal] = useState<ActiveModal>(() => (hasSeenIntro ? 'none' : 'about'));
  const [aboutFromSettings, setAboutFromSettings] = useState(false);
  const [confirmAction, setConfirmAction] = useState<ConfirmAction>(null);

  const play = () => {
    const phaseId = Math.min(level + 1, LAST_PHASE_ID);
    navigate(phasePath((findModuleByPhase(phaseId) ?? MODULE_1).id, phaseId));
  };

  const closeAll = () => {
    markIntroSeen();
    setActiveModal('none');
    setConfirmAction(null);
  };
  const openSettings = () => setActiveModal('settings');
  const openAbout = () => {
    setAboutFromSettings(true);
    setActiveModal('about');
  };
  const cancelConfirm = () => setConfirmAction(null);

  const confirmDelete = async () => {
    if (!(await handleDeleteAccount())) cancelConfirm();
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <AvatarPlate username={username} avatarId={avatarId} level={level} onSettingsClick={openSettings} />

      <button
        type="button"
        className="bg-yellow-600 w-100 text-amber-900 rounded-md py-2 font-start text-3xl fixed z-10 bottom-5 left-5 cursor-pointer hover:bg-yellow-500 active:scale-95 transition-transform duration-150"
        onClick={play}
      >
        {messages.map.play}
      </button>

      <img src={logoOutlineImage} alt={messages.common.logoAlt} className="fixed z-10 bottom-0 right-5 w-40" />

      <MapBackground />

      <ModalPaper open={activeModal === 'settings'} onClose={closeAll} darkenBackground>
        <div className="flex flex-col items-center h-full">
          <h2 className="text-4xl mb-30 font-black font-start text-amber-900">{settings.title}</h2>
          <div className="flex flex-col gap-6">
            <Button size="lg" className="w-70" onClick={() => setActiveModal('editProfile')}>
              {settings.editProfile}
            </Button>
            <Button size="lg" className="w-70" onClick={openAbout}>
              {settings.about}
            </Button>
            <Button size="lg" variant="danger" className="w-70" onClick={() => setConfirmAction('logout')}>
              {settings.logout}
            </Button>
          </div>
        </div>
      </ModalPaper>

      <ModalPaper open={activeModal === 'editProfile'} onClose={closeAll} onBack={openSettings} darkenBackground>
        <EditProfileForm onSuccess={closeAll} onRequestDelete={() => setConfirmAction('delete')} />
      </ModalPaper>

      <ModalScroll
        open={activeModal === 'about'}
        title={about.title}
        description={about.description}
        onClose={closeAll}
        onBack={aboutFromSettings ? openSettings : undefined}
      />

      <ModalConfirm
        open={confirmAction === 'logout'}
        title={logout.title}
        message={logout.message}
        confirmLabel={logout.confirm}
        onConfirm={handleLogout}
        onCancel={cancelConfirm}
        isLoading={isProcessing}
      />

      <ModalConfirm
        open={confirmAction === 'delete'}
        title={deleteAccount.title}
        message={deleteAccount.message}
        confirmLabel={deleteAccount.confirm}
        onConfirm={confirmDelete}
        onCancel={cancelConfirm}
        isLoading={isProcessing}
      />
    </div>
  );
}
