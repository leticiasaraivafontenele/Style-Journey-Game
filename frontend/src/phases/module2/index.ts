import { mapModule2Image, module1PhaseImage } from '../../assets';
import { messages } from '../../locale/pt-BR';
import { defineModule } from '../defineModule';
import Module2Phase from './Module2Phase';
import { module2Phases } from './phases';

export const MODULE_2 = defineModule({
  id: 2,
  title: messages.map.modules.colorsAndTypography,
  image: mapModule2Image,
  phaseBackground: module1PhaseImage,
  intro: messages.map.moduleIntros.colorsAndTypography,
  phases: module2Phases,
  PhaseComponent: Module2Phase,
});
