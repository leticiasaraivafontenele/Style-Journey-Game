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
          Para dar um estilo a um elemento em css, voce deve escrever algo assim:
        </p>
        <p>
            <HighlightedText>seletor {'{'} propriedade: valor; {'}'}</HighlightedText>.
        </p>
        <p>
          O seletor é a parte que diz ao navegador quais elementos devem receber o estilo.
        </p>
        <p>
          Um <HighlightedText>seletor de tipo</HighlightedText> (ou seletor de tag) seleciona todos os elementos de um
          determinado nome de tag.
        </p>
        <p>
          Por exemplo, escrever <HighlightedText>A</HighlightedText> seleciona todos os elementos <TagText>A</TagText>{' '}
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
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/Type_selectors',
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
          Por exemplo, <HighlightedText>.colorido</HighlightedText> seleciona todos os elementos que possuem class="colorido".
        </p>
        <p>Elementos diferentes podem compartilhar a mesma classe, assim obtendo estilos compartilhados.</p>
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
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/Class_selectors',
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
        <p>IDs são únicos: cada ID deve aparecer apenas uma vez por página em um elemento específico.</p>
      </>
    ),
    instructions: (
      <>
        Selecione a <TagText>prateleira</TagText> com o id <HighlightedText>alta</HighlightedText>.
      </>
    ),
    terminal: terminal`
      ${INPUT} {
        seu-estilo: aqui;
      }
    `,
    solution: '#alta',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/ID_selectors',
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
      </>
    ),
    instructions: (
      <>
        Selecione apenas as <TagText>poção</TagText> que estão dentro da alguma <TagText>prateleira</TagText>.
      </>
    ),
    terminal: terminal`
      ${INPUT} {
        seu-estilo: aqui;
      }
    `,
    solution: 'prateleira poção',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/Descendant_combinator',
    board: STUDY_ROOM,
  },
];
