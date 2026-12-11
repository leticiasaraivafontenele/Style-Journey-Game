import { mapModule1Image, module1PhaseImage } from '../../assets';
import { messages } from '../../locale/pt-BR';
import { defineModule } from '../defineModule';
import Module1Phase from './Module1Phase';
import { module1Phases } from './phases';

export const MODULE_1 = defineModule({
  id: 1,
  title: messages.map.modules.selectors,
  image: mapModule1Image,
  phaseBackground: module1PhaseImage,
  intro: messages.map.moduleIntros.selectors,
  phases: module1Phases,
  PhaseComponent: Module1Phase,
});
