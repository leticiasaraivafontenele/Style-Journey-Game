import { HighlightedText, TagText } from '../../components/phase/HighlightedText';
import { INPUT, terminal } from '../terminal';
import type { PhaseDefinition } from '../types';
import { POTION } from './board';
import type { PotionBoard } from './board';

const DEFAULT_TERMINAL = terminal`
  ${INPUT} {
    seu-estilo: aqui;
  }
`;

const VENENO = { tipo: 'veneno' };

const STUDY_ROOM: PotionBoard = {
  topShelf: {
    id: 'alta',
    items: [{ sprite: POTION.red }, { sprite: POTION.blue }],
  },
  bottomShelf: {
    items: [],
  },
  table: {
    items: [{ sprite: POTION.red }],
  },
};

const BOXED_SHELVES: PotionBoard = {
  topShelf: {
    items: [{ sprite: POTION.red }, { items: [{ sprite: POTION.blue }, { sprite: POTION.green }] }],
  },
  bottomShelf: {
    items: [{ items: [{ sprite: POTION.red }] }, { sprite: POTION.blue }],
  },
  table: {
    items: [{ sprite: POTION.green }, { sprite: POTION.red }],
  },
};

export const module1Phases: PhaseDefinition<PotionBoard>[] = [
  {
    id: 1,
    title: 'O inventário de poções',
    concept: 'Seletor de Tipo',
    description: (
      <>
        <p>Para dar um estilo a um elemento em css, você deve escrever algo assim:</p>
        <p>
          <HighlightedText>seletor {'{'} propriedade: valor; {'}'}</HighlightedText>.
        </p>
        <p>O seletor é a parte que diz ao navegador quais elementos devem receber o estilo.</p>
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
    terminal: DEFAULT_TERMINAL,
    solution: 'poção',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/Type_selectors',
    board: {
      topShelf: {
        items: [{ sprite: POTION.red }, { sprite: POTION.blue }],
      },
      bottomShelf: {
        items: [],
      },
      table: {
        items: [{ sprite: POTION.red }],
      },
    },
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
          Por exemplo, <HighlightedText>.colorido</HighlightedText> seleciona todos os elementos que possuem
          class="colorido".
        </p>
        <p>Elementos diferentes podem compartilhar a mesma classe, assim obtendo estilos compartilhados.</p>
      </>
    ),
    instructions: (
      <>
        Selecione apenas as <TagText>poção</TagText> com a classe <HighlightedText>azul</HighlightedText>.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: '.azul',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/Class_selectors',
    board: {
      topShelf: {
        items: [{ sprite: POTION.red }, { sprite: POTION.blue, class: 'azul' }],
      },
      bottomShelf: {
        items: [{ sprite: POTION.blue, class: 'azul' }],
      },
      table: {
        items: [{ sprite: POTION.red }],
      },
    },
  },
  {
    id: 3,
    title: 'A poção de cura',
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
        Selecione a <TagText>poção</TagText> com o id <HighlightedText>cura</HighlightedText>.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: '#cura',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/ID_selectors',
    board: {
      topShelf: {
        items: [{ sprite: POTION.red }, { sprite: POTION.blue }],
      },
      bottomShelf: {
        items: [{ sprite: POTION.redTag, id: 'cura' }],
      },
      table: {
        items: [{ sprite: POTION.red }],
      },
    },
  },
  {
    id: 4,
    title: 'Magia com tudo',
    concept: 'Seletor Universal',
    description: (
      <>
        <p>
          Um <HighlightedText>seletor universal</HighlightedText> seleciona todos os elementos no documento.
        </p>
        <p>
          Para usar, utilize o asterisco (<HighlightedText>*</HighlightedText>).
        </p>
        <p>
          Por exemplo, <HighlightedText>*</HighlightedText> seleciona todos os elementos no documento.
        </p>
      </>
    ),
    instructions: <>Selecione todos os elementos.</>,
    terminal: DEFAULT_TERMINAL,
    solution: '*',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/Universal_selectors',
    board: STUDY_ROOM,
  },
  {
    id: 5,
    title: 'Poções venenosas',
    concept: 'Seletor de Atributo',
    description: (
      <>
        <p>
          Um <HighlightedText>seletor de atributo</HighlightedText> seleciona elementos de acordo com os atributos que
          eles possuem.
        </p>
        <p>
          Escrevendo <HighlightedText>[atributo]</HighlightedText>, você seleciona todos os elementos que têm aquele
          atributo, seja qual for o valor.
        </p>
        <p>
          Escrevendo <HighlightedText>[atributo="valor"]</HighlightedText>, você seleciona apenas os elementos em que o
          atributo tem exatamente aquele valor.
        </p>
        <p>
          Por exemplo, <HighlightedText>[cor="verde"]</HighlightedText> seleciona todos os elementos com cor="verde".
        </p>
      </>
    ),
    instructions: (
      <>
        Selecione as <TagText>poção</TagText> cujo atributo <HighlightedText>tipo</HighlightedText> é igual a{' '}
        <HighlightedText>veneno</HighlightedText>.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: '[tipo="veneno"]',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/Attribute_selectors',
    board: {
      topShelf: {
        items: [
          { sprite: POTION.red, attrs: { tipo: 'cura' } },
          { sprite: POTION.green, attrs: VENENO },
        ],
      },
      bottomShelf: {
        items: [{ sprite: POTION.green, attrs: VENENO }, { sprite: POTION.blue }],
      },
      table: {
        items: [{ sprite: POTION.green }, { sprite: POTION.green, attrs: VENENO }],
      },
    },
  },
  {
    id: 6,
    title: 'Separando as encomendas',
    concept: 'Seletor de Agrupamento',
    description: (
      <>
        <p>
          O <HighlightedText>seletor de agrupamento</HighlightedText> (ou lista de seletores) aplica o mesmo estilo a
          vários seletores de uma só vez.
        </p>
        <p>
          Para usar, separe os seletores por vírgula: <HighlightedText>A, B</HighlightedText> seleciona todos os
          elementos que combinam com <HighlightedText>A</HighlightedText> e também todos os que combinam com{' '}
          <HighlightedText>B</HighlightedText>.
        </p>
        <p>
          Por exemplo, <HighlightedText>.livro, #mapa</HighlightedText> seleciona os elementos com a classe livro e o
          elemento com id mapa.
        </p>
      </>
    ),
    instructions: (
      <>
        Selecione as <TagText>poção</TagText> com a classe <HighlightedText>azul</HighlightedText> e as com a classe{' '}
        <HighlightedText>vermelha</HighlightedText>, deixando as verdes de fora.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: '.azul, .vermelha',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/Selector_list',
    board: {
      topShelf: {
        items: [
          { sprite: POTION.red, class: 'vermelha' },
          { sprite: POTION.blue, class: 'azul' },
          { sprite: POTION.green, class: 'verde' },
        ],
      },
      bottomShelf: {
        items: [
          { sprite: POTION.green, class: 'verde' },
          { sprite: POTION.blue, class: 'azul' },
        ],
      },
      table: {
        items: [
          { sprite: POTION.red, class: 'vermelha' },
          { sprite: POTION.green, class: 'verde' },
        ],
      },
    },
  },
  {
    id: 7,
    title: 'Segredos das prateleiras',
    concept: 'Seletor Descendente',
    description: (
      <>
        <p>
          Um <HighlightedText>seletor descendente</HighlightedText> seleciona elementos que estão dentro de outro
          elemento, em qualquer nível de profundidade.
        </p>
        <p>
          Para usar, separe dois seletores com um espaço: <HighlightedText>A B</HighlightedText> seleciona todos os{' '}
          <HighlightedText>B</HighlightedText> que estão dentro de algum <HighlightedText>A</HighlightedText>, mesmo que
          haja outros elementos no meio.
        </p>
      </>
    ),
    instructions: (
      <>
        Selecione todas as <TagText>poção</TagText> que estão dentro de alguma <TagText>prateleira</TagText>, inclusive
        as guardadas em <TagText>caixa</TagText>.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: 'prateleira poção',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/Descendant_combinator',
    board: BOXED_SHELVES,
  },
  {
    id: 8,
    title: 'Fora das caixas',
    concept: 'Combinador de Filho',
    description: (
      <>
        <p>
          O <HighlightedText>combinador de filho</HighlightedText> seleciona apenas os elementos que estão diretamente
          dentro de outro, ou seja, os filhos imediatos.
        </p>
        <p>
          Para usar, coloque um <HighlightedText>{'>'}</HighlightedText> entre os seletores:{' '}
          <HighlightedText>A {'>'} B</HighlightedText> seleciona os <HighlightedText>B</HighlightedText> cujo pai é um{' '}
          <HighlightedText>A</HighlightedText>.
        </p>
        <p>
          Diferente do seletor descendente, um <HighlightedText>B</HighlightedText> que está dentro de outro elemento
          dentro de <HighlightedText>A</HighlightedText> não é selecionado.
        </p>
      </>
    ),
    instructions: (
      <>
        Selecione apenas as <TagText>poção</TagText> que estão diretamente em uma <TagText>prateleira</TagText>, sem
        contar as que estão dentro de <TagText>caixa</TagText>.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: 'prateleira > poção',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/Child_combinator',
    board: BOXED_SHELVES,
  },
  {
    id: 9,
    title: 'A poção ao lado',
    concept: 'Combinador de Irmão Adjacente',
    description: (
      <>
        <p>
          Elementos que têm o mesmo pai são chamados de <HighlightedText>irmãos</HighlightedText>.
        </p>
        <p>
          O <HighlightedText>combinador de irmão adjacente</HighlightedText> seleciona o elemento que vem
          imediatamente depois de outro, com o mesmo pai.
        </p>
        <p>
          Para usar, coloque um <HighlightedText>+</HighlightedText> entre os seletores:{' '}
          <HighlightedText>A + B</HighlightedText> seleciona o <HighlightedText>B</HighlightedText> que vem logo após um{' '}
          <HighlightedText>A</HighlightedText>.
        </p>
      </>
    ),
    instructions: (
      <>
        Selecione cada <TagText>poção</TagText> que vem logo depois de uma <TagText>poção</TagText> com a classe{' '}
        <HighlightedText>vermelha</HighlightedText>.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: '.vermelha + poção',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/Adjacent_sibling_combinator',
    board: {
      topShelf: {
        items: [{ sprite: POTION.red, class: 'vermelha' }, { sprite: POTION.blue }, { sprite: POTION.green }],
      },
      bottomShelf: {
        items: [
          { sprite: POTION.blue },
          { sprite: POTION.red, class: 'vermelha' },
          { sprite: POTION.green },
          { sprite: POTION.blue },
        ],
      },
      table: {
        items: [{ sprite: POTION.green }, { sprite: POTION.red, class: 'vermelha' }],
      },
    },
  },
  {
    id: 10,
    title: 'Depois da cura',
    concept: 'Combinador Geral de Irmãos',
    description: (
      <>
        <p>
          O <HighlightedText>combinador geral de irmãos</HighlightedText> seleciona todos os irmãos que vêm depois de um
          elemento, não apenas o primeiro.
        </p>
        <p>
          Para usar, coloque um <HighlightedText>~</HighlightedText> entre os seletores:{' '}
          <HighlightedText>A ~ B</HighlightedText> seleciona todos os <HighlightedText>B</HighlightedText> que vêm
          depois de um <HighlightedText>A</HighlightedText>, dentro do mesmo pai.
        </p>
        <p>Os irmãos que vêm antes de A não são selecionados.</p>
      </>
    ),
    instructions: (
      <>
        Selecione todas as <TagText>poção</TagText> que vêm depois da poção com id{' '}
        <HighlightedText>cura</HighlightedText>, na mesma prateleira.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: '#cura ~ poção',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/General_sibling_combinator',
    board: {
      topShelf: {
        items: [{ sprite: POTION.red }, { sprite: POTION.blue }],
      },
      bottomShelf: {
        items: [
          { sprite: POTION.blue },
          { sprite: POTION.redTag, id: 'cura' },
          { sprite: POTION.green },
          { sprite: POTION.blue },
        ],
      },
      table: {
        items: [{ sprite: POTION.green }, { sprite: POTION.blue }],
      },
    },
  },
  {
    id: 11,
    title: 'Raridades azuis',
    concept: 'Seletor Composto',
    description: (
      <>
        <p>
          Você pode juntar vários seletores simples, sem espaço entre eles, para formar um{' '}
          <HighlightedText>seletor composto</HighlightedText>.
        </p>
        <p>
          Assim, o elemento precisa atender a <strong>todos</strong> eles ao mesmo tempo:{' '}
          <HighlightedText>A.x.y</HighlightedText> seleciona os elementos <TagText>A</TagText> que têm a classe x e
          também a classe y.
        </p>
        <p>
          Cuidado com o espaço: <HighlightedText>.x .y</HighlightedText> é um seletor descendente, e não um composto.
        </p>
      </>
    ),
    instructions: (
      <>
        Selecione as <TagText>poção</TagText> que têm a classe <HighlightedText>azul</HighlightedText> e também a
        classe <HighlightedText>rara</HighlightedText>.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: '.azul.rara',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/CSS_selectors/Selector_structure',
    board: {
      topShelf: {
        items: [
          { sprite: POTION.blue, class: 'azul' },
          { sprite: POTION.blue, class: 'azul rara' },
        ],
      },
      bottomShelf: {
        items: [{ sprite: POTION.green, class: 'verde rara' }, { sprite: POTION.red }],
      },
      table: {
        items: [
          { sprite: POTION.blue, class: 'azul rara' },
          { sprite: POTION.blue, class: 'azul' },
        ],
      },
    },
  },
  {
    id: 12,
    title: 'Venenos escondidos',
    concept: 'Revisão: Atributo e Filho',
    description: (
      <>
        <p>Hora de combinar o que você aprendeu!</p>
        <p>
          Lembre-se: <HighlightedText>[atributo="valor"]</HighlightedText> filtra elementos pelo valor de um atributo,
          e <HighlightedText>A {'>'} B</HighlightedText> seleciona os <HighlightedText>B</HighlightedText> que são
          filhos diretos de <HighlightedText>A</HighlightedText>.
        </p>
        <p>Qualquer seletor pode ser usado de cada lado de um combinador.</p>
      </>
    ),
    instructions: (
      <>
        Selecione as <TagText>poção</TagText> com <HighlightedText>tipo</HighlightedText> igual a{' '}
        <HighlightedText>veneno</HighlightedText> que estão guardadas dentro de uma <TagText>caixa</TagText>.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: 'caixa > [tipo="veneno"]',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/Attribute_selectors',
    board: {
      topShelf: {
        items: [
          { sprite: POTION.green, attrs: VENENO },
          { items: [{ sprite: POTION.green, attrs: VENENO }, { sprite: POTION.red }] },
        ],
      },
      bottomShelf: {
        items: [
          { items: [{ sprite: POTION.green, attrs: VENENO }, { sprite: POTION.blue }] },
          { sprite: POTION.green, attrs: VENENO },
        ],
      },
      table: {
        items: [{ items: [{ sprite: POTION.red, attrs: { tipo: 'cura' } }] }, { sprite: POTION.green, attrs: VENENO }],
      },
    },
  },
  {
    id: 13,
    title: 'Pedido especial',
    concept: 'Revisão: Agrupamento, Composto e ID',
    description: (
      <>
        <p>Um cliente fez um pedido bem específico. Use tudo o que aprendeu para separá-lo!</p>
        <p>
          Lembre-se: a vírgula (<HighlightedText>A, B</HighlightedText>) junta seletores diferentes, um seletor
          composto (<HighlightedText>A.x</HighlightedText>) exige todas as condições no mesmo elemento e o{' '}
          <HighlightedText>#</HighlightedText> seleciona pelo id.
        </p>
      </>
    ),
    instructions: (
      <>
        Selecione as <TagText>poção</TagText> com a classe <HighlightedText>azul</HighlightedText> que estão
        diretamente sobre a <TagText>mesa</TagText> e também a poção com id <HighlightedText>cura</HighlightedText>.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: 'mesa > poção.azul, #cura',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/Selector_list',
    board: {
      topShelf: {
        items: [
          { sprite: POTION.blue, class: 'azul' },
          { sprite: POTION.redTag, id: 'cura' },
        ],
      },
      bottomShelf: {
        items: [{ items: [{ sprite: POTION.blue, class: 'azul' }] }, { sprite: POTION.green }],
      },
      table: {
        items: [
          { sprite: POTION.blue, class: 'azul' },
          { sprite: POTION.red },
          { items: [{ sprite: POTION.blue, class: 'azul' }] },
          { sprite: POTION.blue, class: 'azul' },
        ],
      },
    },
  },
  {
    id: 14,
    title: 'O grande teste do mago',
    concept: 'Revisão Final: Filho, Irmãos e Atributo',
    description: (
      <>
        <p>Este é o último desafio do módulo. O mago quer ver se você domina mesmo a magia dos seletores!</p>
        <p>
          Você pode encadear vários combinadores no mesmo seletor. Leia da direita para a esquerda:{' '}
          <HighlightedText>A {'>'} B ~ C</HighlightedText> seleciona os <HighlightedText>C</HighlightedText> que vêm
          depois de um <HighlightedText>B</HighlightedText>, sendo que esse <HighlightedText>B</HighlightedText> é filho
          direto de <HighlightedText>A</HighlightedText>.
        </p>
        <p>Nem toda poção verde é veneno: confira os atributos no html.</p>
      </>
    ),
    instructions: (
      <>
        Selecione as <TagText>poção</TagText> com <HighlightedText>tipo</HighlightedText> igual a{' '}
        <HighlightedText>veneno</HighlightedText> que vêm depois de uma <TagText>caixa</TagText>, mas apenas nas{' '}
        <TagText>prateleira</TagText>.
      </>
    ),
    terminal: DEFAULT_TERMINAL,
    solution: 'prateleira > caixa ~ [tipo="veneno"]',
    docUrl: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS/CSS_selectors',
    board: {
      topShelf: {
        items: [
          { sprite: POTION.green, attrs: VENENO },
          { items: [{ sprite: POTION.red }] },
          { sprite: POTION.blue },
          { sprite: POTION.green, attrs: VENENO },
        ],
      },
      bottomShelf: {
        items: [
          { items: [{ sprite: POTION.blue }] },
          { sprite: POTION.green, attrs: { tipo: 'cura' } },
          { sprite: POTION.green, attrs: VENENO },
        ],
      },
      table: {
        items: [{ items: [{ sprite: POTION.green, attrs: VENENO }] }, { sprite: POTION.green, attrs: VENENO }],
      },
    },
  },
];
