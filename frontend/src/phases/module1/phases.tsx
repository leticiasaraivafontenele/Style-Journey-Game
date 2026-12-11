import { HighlightedText, TagText } from '../../components/phase/HighlightedText';
import { INPUT, terminal } from '../terminal';
import type { PhaseDefinition } from '../types';
import { POTION } from './board';
import type { PotionBoard } from './board';

const STUDY_ROOM: PotionBoard = {
  topShelf: {
    id: 'alta',
    items: [{ sprite: POTION.red }, { sprite: POTION.blue, class: 'azul' }],
  },
  bottomShelf: {
    items: [{ sprite: POTION.blue, class: 'azul' }],
  },
  table: {
    items: [{ sprite: POTION.red }],
  },
};

export const module1Phases: PhaseDefinition<PotionBoard>[] = [
  {
    id: 1,
    title: 'O inventário de poções',
    concept: 'Seletor de Tipo',
    description: (
      <>
        <p>
          Um <HighlightedText>seletor de tipo</HighlightedText> (ou seletor de tag) seleciona todos os elementos de um
          determinado nome de tag.
        </p>
        <p>
          Por exemplo, escrever <HighlightedText>poção</HighlightedText> seleciona todos os elementos <TagText>poção</TagText>{' '}
          presentes no documento, independentemente de onde estejam.
        </p>
      </>
    ),
    instructions: (
      <>
        Selecione todas as tags <TagText>poção</TagText>.
      </>
    ),
    terminal: terminal`
      ${INPUT} {
        seu-estilo: aqui;
      }
    `,
    solution: 'poção',
    board: STUDY_ROOM,
  },
  {
    id: 2,
    title: 'A coleção azul',
    concept: 'Seletor de Classe',
    description: (
      <>
        <p>
          Um <HighlightedText>seletor de classe</HighlightedText> seleciona todos os elementos que possuem um determinado
          valor no atributo class.
        </p>
        <p>
          Para usar, coloque um ponto (<HighlightedText>.</HighlightedText>) antes do nome da classe.
        </p>
        <p>
          Por exemplo, <HighlightedText>.azul</HighlightedText> seleciona todos os elementos que possuem class="azul".
        </p>
      </>
    ),
    instructions: (
      <>
        Selecione apenas as <TagText>poção</TagText> com a classe <HighlightedText>azul</HighlightedText>.
      </>
    ),
    terminal: terminal`
      ${INPUT} {
        seu-estilo: aqui;
      }
    `,
    solution: '.azul',
    board: STUDY_ROOM,
  },
  {
    id: 3,
    title: 'A prateleira do mestre',
    concept: 'Seletor de ID',
    description: (
      <>
        <p>
          Um <HighlightedText>seletor de ID</HighlightedText> seleciona o elemento que possui um determinado valor no
          atributo id.
        </p>
        <p>
          Para usar, coloque um sustenido (<HighlightedText>#</HighlightedText>) antes do nome do ID.
        </p>
        <p>
          Por exemplo, <HighlightedText>#alta</HighlightedText> seleciona o elemento com id="alta".
        </p>
        <p>IDs são únicos: cada ID deve aparecer apenas uma vez por página.</p>
      </>
    ),
    instructions: (
      <>
        Selecione a <TagText>prateleira</TagText> com o id <HighlightedText>alta</HighlightedText>.
      </>
    ),
    terminal: terminal`
      ${INPUT} {
        border: 2px solid gold;
      }
    `,
    solution: '#alta',
    board: STUDY_ROOM,
  },
  {
    id: 4,
    title: 'Segredos da prateleira alta',
    concept: 'Seletor Descendente',
    description: (
      <>
        <p>
          Um <HighlightedText>seletor descendente</HighlightedText> seleciona elementos que estão dentro de outro
          elemento, em qualquer nível de profundidade.
        </p>
        <p>
          Para usar, separe dois seletores com um espaço: <HighlightedText>A B</HighlightedText> seleciona todos os{' '}
          <HighlightedText>B</HighlightedText> que estão dentro de algum <HighlightedText>A</HighlightedText>.
        </p>
        <p>
          Por exemplo, <HighlightedText>#alta poção</HighlightedText> seleciona apenas as <TagText>poção</TagText> que estão
          dentro do elemento com id="alta".
        </p>
      </>
    ),
    instructions: (
      <>
        Selecione apenas as <TagText>poção</TagText> que estão dentro da <TagText>prateleira</TagText> com id{' '}
        <HighlightedText>alta</HighlightedText>.
      </>
    ),
    terminal: terminal`
      ${INPUT} {
        color: gold;
      }
    `,
    solution: '#alta poção',
    board: STUDY_ROOM,
  },
];
