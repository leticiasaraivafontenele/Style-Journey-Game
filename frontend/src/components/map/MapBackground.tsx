import { useMemo } from 'react';
import { getAvatarImage } from '../../constants/avatars';
import { MODULES } from '../../constants/modules';
import { useAuth } from '../../hooks/useAuth';
import { useCompletedLevels } from '../../hooks/useCompletedLevels';
import { format, messages } from '../../locale/pt-BR';
import ModuleHeader from './ModuleHeader';
import PhaseDisc from './PhaseDisc';

export default function MapBackground() {
  const { level, avatarId } = useAuth();
  const { levels } = useCompletedLevels();
  const avatarImage = getAvatarImage(avatarId);

  const qualityByLevel = useMemo(
    () => new Map(levels.map((record) => [record.level, record.quality ?? null])),
    [levels],
  );

  return (
    <div className="w-full bg-lime-500">
      {MODULES.map((module) => (
        <section key={module.id} className="w-full">
          <ModuleHeader title={module.title} />
          <div className="relative w-full">
            <img
              src={module.image}
              alt={format(messages.map.moduleImageAlt, { id: module.id })}
              className="block w-full [image-rendering:pixelated]"
            />
            {module.phases.map((phase, phaseIndex) => (
              <PhaseDisc
                key={phase.id}
                phase={phase}
                index={phaseIndex}
                total={module.phases.length}
                moduleId={module.id}
                userLevel={level}
                avatarImage={avatarImage}
                quality={qualityByLevel.get(phase.id) ?? null}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
