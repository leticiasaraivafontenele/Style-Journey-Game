import { HighlightedText } from '../../components/phase/HighlightedText';
import { INPUT, terminal } from '../terminal';
import type { PhaseDefinition } from '../types';
import type { TextBoard } from './board';

const DEFAULT_TERMINAL = terminal`
  pergaminho {
    ${INPUT}
  }
`;

export const module2Phases: PhaseDefinition<TextBoard>[] = [
  {
    id: 15,
    title: 'A tinta da floresta',
    concept: 'Color',
    description: (
      <>
        <p>
          Agora que você já sabe selecionar elementos, é hora de estilizá-los. Um estilo é escrito como uma declaração:{' '}
          <HighlightedText>propriedade: valor;</HighlightedText>.
        </p>
        <p>
          A propriedade <HighlightedText>color</HighlightedText> define a cor do texto de um elemento.
        </p>
        <p>
          O valor pode ser o nome da cor em inglês, como <HighlightedText>red</HighlightedText>, um código hexadecimal,
          como <HighlightedText>#ff0000</HighlightedText>, ou a função rgb, como{' '}
          <HighlightedText>rgb(255, 0, 0)</HighlightedText>.
        </p>
        <p>
          Por exemplo, <HighlightedText>color: blue;</HighlightedText> deixa o texto azul.
        </p>
      </>
    ),
    instructions: (
      <>
        Deixe o texto do <HighlightedText>pergaminho</HighlightedText> com a cor verde (
        <HighlightedText>green</HighlightedText>).
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: 'color: green;',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/color',
    board: { baseStyle: 'color: black;' },
  },
  {
    id: 16,
    title: 'A caligrafia élfica',
    concept: 'Font-family Genérica',
    description: (
      <>
        <p>
          A propriedade <HighlightedText>font-family</HighlightedText> define a fonte do texto.
        </p>
        <p>As famílias genéricas pedem um tipo de letra, e o navegador escolhe uma fonte instalada desse tipo:</p>
        <p>
          <HighlightedText>serif</HighlightedText>: letras com pequenos traços nas pontas.
        </p>
        <p>
          <HighlightedText>sans-serif</HighlightedText>: letras sem traços nas pontas.
        </p>
        <p>
          <HighlightedText>monospace</HighlightedText>: todas as letras têm a mesma largura.
        </p>
        <p>
          <HighlightedText>cursive</HighlightedText>: letras que imitam a escrita à mão.
        </p>
        <p>
          <HighlightedText>fantasy</HighlightedText>: letras decorativas.
        </p>
        <p>
          Por exemplo, <HighlightedText>font-family: monospace;</HighlightedText>. Famílias genéricas são escritas sem
          aspas.
        </p>
      </>
    ),
    instructions: (
      <>
        Faça o texto do <HighlightedText>pergaminho</HighlightedText> parecer escrito à mão usando uma família genérica.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: 'font-family: cursive;',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/font-family',
    board: { baseStyle: 'font-family: sans-serif;' },
  },
  {
    id: 17,
    title: 'O pergaminho real',
    concept: 'Font-family Específica',
    description: (
      <>
        <p>
          A propriedade <HighlightedText>font-family</HighlightedText> também aceita o nome de uma fonte específica, como{' '}
          <HighlightedText>Arial</HighlightedText> ou <HighlightedText>Verdana</HighlightedText>.
        </p>
        <p>
          Como a fonte pode não existir no computador de quem visita a página, é uma boa prática terminar a lista com uma
          família genérica de reserva, separada por vírgula.
        </p>
        <p>
          Por exemplo, <HighlightedText>font-family: Arial, sans-serif;</HighlightedText> usa Arial e, se ela não existir,
          uma fonte sans-serif.
        </p>
        <p>
          Nomes com espaço devem ficar entre aspas, como <HighlightedText>"Times New Roman"</HighlightedText>.
        </p>
      </>
    ),
    instructions: (
      <>
        Use a fonte <HighlightedText>Georgia</HighlightedText> no texto do{' '}
        <HighlightedText>pergaminho</HighlightedText>, com a família genérica{' '}
        <HighlightedText>serif</HighlightedText> como reserva.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: 'font-family: Georgia, serif;',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/font-family',
    board: { baseStyle: 'font-family: sans-serif;' },
  },
];
