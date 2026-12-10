import { useParams } from 'react-router';
import { LuConstruction } from 'react-icons/lu';
import { menuBackgroundImage } from '../assets';
import SelectorPhaseView from '../components/phase/SelectorPhaseView';
import FullScreen from '../components/ui/FullScreen';
import Spinner from '../components/ui/Spinner';
import { usePhaseProgress } from '../hooks/usePhaseProgress';
import { messages } from '../locale/pt-BR';
import { module1Phases } from '../phases/module1';
import type { SelectorPhase } from '../types/phase';

export default function Module1PhasePage() {
  const { id } = useParams<{ id: string }>();
  const phase = module1Phases.find((p) => p.id === Number(id));

  if (!phase) {
    return (
      <FullScreen background={menuBackgroundImage}>
        <p className="text-4xl font-bold">{messages.phase.notFound}</p>
        <LuConstruction size={200} className="text-red-500" />
      </FullScreen>
    );
  }

  // Keying by phase id resets every piece of phase state when moving to the next phase.
  return <Module1Phase key={phase.id} phase={phase} />;
}

function Module1Phase({ phase }: { phase: SelectorPhase }) {
  const { isLoading, record } = usePhaseProgress(phase.id);

  if (isLoading) {
    return (
      <FullScreen background={menuBackgroundImage}>
        <Spinner />
      </FullScreen>
    );
  }

  return <SelectorPhaseView phase={phase} completedRecord={record?.userSolution ? record : null} />;
}
