import { HighlightedText } from '../../components/phase/HighlightedText';
import { INPUT, terminal } from '../terminal';
import type { PhaseDefinition } from '../types';
import type { TextBoard } from './board';

const DEFAULT_TERMINAL = terminal`
  pergaminho {
    ${INPUT}
  }
`;

const LIST_TERMINAL = terminal`
  lista {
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
  {
    id: 18,
    title: 'As letras encolhidas',
    concept: 'Font-size',
    description: (
      <>
        <p>
          A propriedade <HighlightedText>font-size</HighlightedText> define o tamanho do texto.
        </p>
        <p>
          Uma das unidades mais usadas é o pixel, escrito como <HighlightedText>px</HighlightedText>. Quanto
          maior o número, maior a letra.
        </p>
        <p>
          O número e a unidade ficam juntos, sem espaço: <HighlightedText>16px</HighlightedText>, e não{' '}
          <HighlightedText>16 px</HighlightedText>.
        </p>
        <p>
          Por exemplo, <HighlightedText>font-size: 40px;</HighlightedText> deixa o texto com 40 pixels.
        </p>
      </>
    ),
    instructions: (
      <>
        Um feitiço encolheu as letras! Deixe o texto do <HighlightedText>pergaminho</HighlightedText> com{' '}
        <HighlightedText>24px</HighlightedText>.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: 'font-size: 24px;',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/font-size',
    board: { baseStyle: 'font-size: 12px;' },
  },
  {
    id: 19,
    title: 'A voz do vento',
    concept: 'Font-style',
    description: (
      <>
        <p>
          A propriedade <HighlightedText>font-style</HighlightedText> define se o texto fica reto ou inclinado.
        </p>
        <p>
          <HighlightedText>normal</HighlightedText>: texto reto, o valor padrão.
        </p>
        <p>
          <HighlightedText>italic</HighlightedText>: usa a versão itálica da fonte, desenhada já inclinada.
        </p>
        <p>
          <HighlightedText>oblique</HighlightedText>: inclina as letras da versão normal da fonte.
        </p>
        <p>
          Por exemplo, <HighlightedText>font-style: oblique;</HighlightedText>. Se a fonte não tiver uma das
          versões inclinadas, o navegador pode usar a outra, e as duas ficam parecidas.
        </p>
      </>
    ),
    instructions: (
      <>
        Os elfos escrevem em itálico as palavras sopradas pelo vento. Deixe o texto do{' '}
        <HighlightedText>pergaminho</HighlightedText> em itálico.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: 'font-style: italic;',
    docUrl: 'https://developer.mozilla.org/en-US/docs/Web/CSS/font-style',
    board: { baseStyle: 'font-style: normal;' },
  },
  {
    id: 20,
    title: 'A tinta reforçada',
    concept: 'Font-weight: Nomes',
    description: (
      <>
        <p>
          A propriedade <HighlightedText>font-weight</HighlightedText> define o peso do texto, ou seja, a
          espessura das letras.
        </p>
        <p>
          <HighlightedText>normal</HighlightedText>: peso comum, o valor padrão.
        </p>
        <p>
          <HighlightedText>bold</HighlightedText>: negrito, com letras mais grossas.
        </p>
        <p>
          <HighlightedText>lighter</HighlightedText> e <HighlightedText>bolder</HighlightedText>: um peso mais
          fino ou mais grosso que o do elemento pai.
        </p>
        <p>
          Muitas fontes também têm versões chamadas Light e Black, mas esses nomes não são valores do CSS. Elas
          são escolhidas por número, como você verá na próxima fase.
        </p>
      </>
    ),
    instructions: (
      <>
        A tinta está quase apagada. Deixe o texto do <HighlightedText>pergaminho</HighlightedText> em negrito
        usando uma palavra-chave.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: 'font-weight: bold;',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/font-weight',
    board: { baseStyle: 'font-family: "Roboto Slab", serif; font-weight: normal;' },
  },
  {
    id: 21,
    title: 'O peso das palavras',
    concept: 'Font-weight: 100 a 900',
    description: (
      <>
        <p>
          A propriedade <HighlightedText>font-weight</HighlightedText> também aceita números. Os mais usados vão
          de <HighlightedText>100</HighlightedText> (mais fino) a <HighlightedText>900</HighlightedText> (mais
          grosso), de 100 em 100.
        </p>
        <p>
          Alguns pesos têm nomes conhecidos: <HighlightedText>300</HighlightedText> é Light,{' '}
          <HighlightedText>400</HighlightedText> é o mesmo que normal, <HighlightedText>700</HighlightedText> é
          o mesmo que bold e <HighlightedText>900</HighlightedText> é Black.
        </p>
        <p>
          Por exemplo, <HighlightedText>font-weight: 300;</HighlightedText> deixa o texto fino. O número não
          leva unidade.
        </p>
        <p>
          Se a fonte não tiver o peso pedido, o navegador usa o mais próximo disponível.
        </p>
      </>
    ),
    instructions: (
      <>
        O rei dos elfos quer um decreto impossível de ignorar. Deixe o texto do{' '}
        <HighlightedText>pergaminho</HighlightedText> com o peso Black, usando um número.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: 'font-weight: 900;',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/font-weight',
    board: { baseStyle: 'font-family: "Roboto Slab", serif; font-weight: 400;' },
  },
  {
    id: 22,
    title: 'O convite do baile',
    concept: 'Text-align',
    description: (
      <>
        <p>
          A propriedade <HighlightedText>text-align</HighlightedText> define o alinhamento horizontal do texto.
        </p>
        <p>
          <HighlightedText>left</HighlightedText>: alinha à esquerda.
        </p>
        <p>
          <HighlightedText>right</HighlightedText>: alinha à direita.
        </p>
        <p>
          <HighlightedText>center</HighlightedText>: centraliza o texto.
        </p>
        <p>
          Por exemplo, <HighlightedText>text-align: right;</HighlightedText> encosta o texto no lado direito.
        </p>
      </>
    ),
    instructions: (
      <>
        Os convites do baile élfico são sempre centralizados. Centralize o texto do{' '}
        <HighlightedText>pergaminho</HighlightedText>.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: 'text-align: center;',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/text-align',
    board: { baseStyle: 'text-align: left;' },
  },
  {
    id: 23,
    title: 'O grito da floresta',
    concept: 'Text-transform',
    description: (
      <>
        <p>
          A propriedade <HighlightedText>text-transform</HighlightedText> muda as letras entre maiúsculas e
          minúsculas, sem alterar o texto no html.
        </p>
        <p>
          <HighlightedText>uppercase</HighlightedText>: deixa todas as letras maiúsculas.
        </p>
        <p>
          <HighlightedText>lowercase</HighlightedText>: deixa todas as letras minúsculas.
        </p>
        <p>
          <HighlightedText>none</HighlightedText>: mantém o texto como foi escrito.
        </p>
        <p>
          Por exemplo, <HighlightedText>text-transform: lowercase;</HighlightedText> mostra "Elfo" como "elfo".
        </p>
      </>
    ),
    instructions: (
      <>
        Um aviso urgente precisa ser visto de longe! Deixe todas as letras do{' '}
        <HighlightedText>pergaminho</HighlightedText> maiúsculas.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: 'text-transform: uppercase;',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/text-transform',
    board: { baseStyle: 'text-transform: none;' },
  },
  {
    id: 24,
    title: 'Nomes de nobreza',
    concept: 'Text-transform: Capitalize',
    description: (
      <>
        <p>
          A propriedade <HighlightedText>text-transform</HighlightedText> tem também o valor{' '}
          <HighlightedText>capitalize</HighlightedText>, que deixa maiúscula a primeira letra de cada palavra.
        </p>
        <p>
          As outras letras não mudam: "reino dos elfos" vira "Reino Dos Elfos", mas "ELFOS" continua "ELFOS".
        </p>
        <p>
          É útil em títulos e nomes. Assim como uppercase e lowercase, ele muda só a aparência do texto.
        </p>
      </>
    ),
    instructions: (
      <>
        Na corte élfica, toda palavra é tratada como nobre. Deixe maiúscula a primeira letra de cada palavra do{' '}
        <HighlightedText>pergaminho</HighlightedText>.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: 'text-transform: capitalize;',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/text-transform',
    board: { baseStyle: 'text-transform: none;' },
  },
  {
    id: 25,
    title: 'A linha encantada',
    concept: 'Text-decoration',
    description: (
      <>
        <p>
          A propriedade <HighlightedText>text-decoration</HighlightedText> desenha linhas no texto.
        </p>
        <p>
          <HighlightedText>underline</HighlightedText>: linha embaixo do texto.
        </p>
        <p>
          <HighlightedText>overline</HighlightedText>: linha acima do texto.
        </p>
        <p>
          <HighlightedText>line-through</HighlightedText>: linha no meio, como um texto riscado.
        </p>
        <p>
          <HighlightedText>none</HighlightedText>: remove as linhas. É muito usado para tirar o sublinhado dos links.
        </p>
        <p>
          Por exemplo, <HighlightedText>text-decoration: line-through;</HighlightedText> risca o texto.
        </p>
      </>
    ),
    instructions: (
      <>
        O escriba quer destacar uma profecia. Coloque uma linha embaixo do texto do{' '}
        <HighlightedText>pergaminho</HighlightedText>.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: 'text-decoration: underline;',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/text-decoration',
    board: { baseStyle: 'text-decoration: none;' },
  },
  {
    id: 26,
    title: 'As sombras do bosque',
    concept: 'Text-shadow',
    description: (
      <>
        <p>
          A propriedade <HighlightedText>text-shadow</HighlightedText> cria uma sombra atrás do texto. Ela
          recebe os valores nesta ordem, separados por espaço:
        </p>
        <p>
          <HighlightedText>deslocamento-x</HighlightedText>: move a sombra para a direita.
        </p>
        <p>
          <HighlightedText>deslocamento-y</HighlightedText>: move a sombra para baixo.
        </p>
        <p>
          <HighlightedText>desfoque</HighlightedText>: quanto maior, mais borrada a sombra.
        </p>
        <p>
          <HighlightedText>cor</HighlightedText>: a cor da sombra.
        </p>
        <p>
          Por exemplo, <HighlightedText>text-shadow: 1px 3px 5px blue;</HighlightedText> cria uma sombra azul
          1px à direita, 3px abaixo e com 5px de desfoque.
        </p>
      </>
    ),
    instructions: (
      <>
        Dê ao texto do <HighlightedText>pergaminho</HighlightedText> uma sombra{' '}
        <HighlightedText>gray</HighlightedText>, 2px à direita, 2px abaixo e com 4px de desfoque.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: 'text-shadow: 2px 2px 4px gray;',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/text-shadow',
    board: { baseStyle: 'text-shadow: none;' },
  },
  {
    id: 27,
    title: 'As margens perfeitas',
    concept: 'Text-align: Justify',
    description: (
      <>
        <p>
          Agora vamos organizar o layout do texto. Você já conhece os valores{' '}
          <HighlightedText>left</HighlightedText>, <HighlightedText>right</HighlightedText> e{' '}
          <HighlightedText>center</HighlightedText> da propriedade{' '}
          <HighlightedText>text-align</HighlightedText>.
        </p>
        <p>
          O valor <HighlightedText>justify</HighlightedText> aumenta os espaços entre as palavras para que as
          linhas ocupem toda a largura, alinhadas dos dois lados, como em livros e jornais.
        </p>
        <p>
          A última linha do parágrafo não é esticada.
        </p>
      </>
    ),
    instructions: (
      <>
        Os livros élficos têm as duas margens retas. Justifique o texto do{' '}
        <HighlightedText>pergaminho</HighlightedText>.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: 'text-align: justify;',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/text-align',
    board: { baseStyle: 'text-align: left;' },
  },
  {
    id: 28,
    title: 'Linhas que respiram',
    concept: 'Line-height',
    description: (
      <>
        <p>
          A propriedade <HighlightedText>line-height</HighlightedText> define a altura de cada linha do texto.
          Com linhas mais altas, o texto fica mais espaçado e fácil de ler.
        </p>
        <p>
          O mais recomendado é usar um número sem unidade, que é multiplicado pelo tamanho da fonte.
        </p>
        <p>
          Por exemplo, em um texto de 16px, <HighlightedText>line-height: 1.5;</HighlightedText> cria linhas com
          24px de altura.
        </p>
      </>
    ),
    instructions: (
      <>
        As linhas estão espremidas! Deixe a altura das linhas do <HighlightedText>pergaminho</HighlightedText>{' '}
        igual a <HighlightedText>2</HighlightedText> vezes o tamanho da fonte.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: 'line-height: 2;',
    docUrl: 'https://developer.mozilla.org/en-US/docs/Web/CSS/line-height',
    board: { baseStyle: 'line-height: 1;' },
  },
  {
    id: 29,
    title: 'Letras que dançam',
    concept: 'Letter-spacing',
    description: (
      <>
        <p>
          A propriedade <HighlightedText>letter-spacing</HighlightedText> define o espaço extra entre as letras.
        </p>
        <p>
          Valores positivos afastam as letras, e valores negativos aproximam. O valor padrão é{' '}
          <HighlightedText>normal</HighlightedText>.
        </p>
        <p>
          Por exemplo, <HighlightedText>letter-spacing: 1px;</HighlightedText> afasta um pouco as letras, e{' '}
          <HighlightedText>letter-spacing: -1px;</HighlightedText> deixa todas mais juntas.
        </p>
      </>
    ),
    instructions: (
      <>
        As letras precisam de espaço para dançar. Adicione <HighlightedText>4px</HighlightedText> entre as
        letras do <HighlightedText>pergaminho</HighlightedText>.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: 'letter-spacing: 4px;',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/letter-spacing',
    board: { baseStyle: 'letter-spacing: normal;' },
  },
  {
    id: 30,
    title: 'O silêncio entre palavras',
    concept: 'Word-spacing',
    description: (
      <>
        <p>
          A propriedade <HighlightedText>word-spacing</HighlightedText> define o espaço extra entre as palavras.
        </p>
        <p>
          Ela é parecida com <HighlightedText>letter-spacing</HighlightedText>, mas não muda a distância entre
          as letras de uma mesma palavra.
        </p>
        <p>
          O valor é somado ao espaço que já existe. Por exemplo,{' '}
          <HighlightedText>word-spacing: 5px;</HighlightedText> coloca mais 5px entre as palavras.
        </p>
      </>
    ),
    instructions: (
      <>
        Os elfos leem devagar, com uma pausa a cada palavra. Adicione <HighlightedText>12px</HighlightedText>{' '}
        entre as palavras do <HighlightedText>pergaminho</HighlightedText>.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: 'word-spacing: 12px;',
    docUrl: 'https://developer.mozilla.org/en-US/docs/Web/CSS/word-spacing',
    board: { baseStyle: 'word-spacing: normal;' },
  },
  {
    id: 31,
    title: 'A lista de ingredientes',
    concept: 'List-style: Marcadores',
    description: (
      <>
        <p>
          A propriedade <HighlightedText>list-style</HighlightedText> define a aparência dos marcadores de uma
          lista. Em listas não ordenadas, os mais comuns são:
        </p>
        <p>
          <HighlightedText>disc</HighlightedText>: círculo preenchido, o valor padrão.
        </p>
        <p>
          <HighlightedText>circle</HighlightedText>: círculo vazado.
        </p>
        <p>
          <HighlightedText>square</HighlightedText>: quadrado preenchido.
        </p>
        <p>
          Por exemplo, <HighlightedText>list-style: circle;</HighlightedText>. Para remover os marcadores, use{' '}
          <HighlightedText>none</HighlightedText>.
        </p>
      </>
    ),
    instructions: (
      <>
        O cozinheiro élfico marca seus ingredientes com quadrados. Troque os marcadores da{' '}
        <HighlightedText>lista</HighlightedText> por quadrados preenchidos.
      </>
    ),
    terminal: LIST_TERMINAL,
    solution: 'list-style: square;',
    docUrl: 'https://developer.mozilla.org/en-US/docs/Web/CSS/list-style',
    board: { baseStyle: 'list-style: disc;', list: 'ul' },
  },
  {
    id: 32,
    title: 'Os capítulos do reino',
    concept: 'List-style: Numeração',
    description: (
      <>
        <p>
          Em listas ordenadas, a propriedade <HighlightedText>list-style</HighlightedText> define o tipo de numeração:
        </p>
        <p>
          <HighlightedText>decimal</HighlightedText>: 1, 2, 3, o valor padrão.
        </p>
        <p>
          <HighlightedText>lower-roman</HighlightedText>: i, ii, iii.
        </p>
        <p>
          <HighlightedText>upper-roman</HighlightedText>: I, II, III.
        </p>
        <p>
          <HighlightedText>lower-latin</HighlightedText>: a, b, c.
        </p>
        <p>
          <HighlightedText>upper-latin</HighlightedText>: A, B, C.
        </p>
        <p>
          Por exemplo, <HighlightedText>list-style: lower-latin;</HighlightedText> numera os itens com letras
          minúsculas.
        </p>
      </>
    ),
    instructions: (
      <>
        Os capítulos da história élfica usam algarismos romanos maiúsculos. Aplique essa numeração na{' '}
        <HighlightedText>lista</HighlightedText>.
      </>
    ),
    terminal: LIST_TERMINAL,
    solution: 'list-style: upper-roman;',
    docUrl: 'https://developer.mozilla.org/en-US/docs/Web/CSS/list-style',
    board: { baseStyle: 'list-style: decimal;', list: 'ol' },
  },
];
