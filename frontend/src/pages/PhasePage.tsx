import { useParams } from 'react-router';
import { LuConstruction } from 'react-icons/lu';
import { menuBackgroundImage } from '../assets';
import FullScreen from '../components/ui/FullScreen';
import Spinner from '../components/ui/Spinner';
import { findModule } from '../constants/modules';
import { usePhaseProgress } from '../hooks/usePhaseProgress';
import { messages } from '../locale/pt-BR';
import type { GameModule } from '../phases/types';

export default function PhasePage() {
  const params = useParams<{ moduleId: string; phaseId: string }>();
  const moduleId = Number(params.moduleId);
  const phaseId = Number(params.phaseId);

  const gameModule = findModule(moduleId);
  const phaseExists = gameModule?.phases.some((phase) => phase.id === phaseId);

  if (!gameModule || !phaseExists) {
    return (
      <FullScreen background={menuBackgroundImage}>
        <p className="text-4xl font-bold">{messages.phase.notFound}</p>
        <LuConstruction size={200} className="text-red-500" />
      </FullScreen>
    );
  }

  return <LoadedPhase key={`${moduleId}-${phaseId}`} gameModule={gameModule} phaseId={phaseId} />;
}

function LoadedPhase({ gameModule, phaseId }: { gameModule: GameModule; phaseId: number }) {
  const { isLoading, record } = usePhaseProgress(phaseId);

  if (isLoading) {
    return (
      <FullScreen background={menuBackgroundImage}>
        <Spinner />
      </FullScreen>
    );
  }

  return gameModule.renderPhase(phaseId, record?.userSolution ? record : null);
}
