export const messages = {
  common: {
    confirm: "Confirmar",
    cancel: "Cancelar",
    wait: "Aguarde...",
    close: "Fechar",
    back: "Voltar",
    loading: "Carregando...",
    logoAlt: "logo",
    avatarAlt: "avatar",
  },
  menu: {
    play: "Jogar",
  },
  auth: {
    fields: {
      usernameLabel: "Usuário",
      usernamePlaceholder: "Digite seu usuário",
      emailLabel: "E-mail",
      emailPlaceholder: "Digite seu e-mail",
      passwordLabel: "Senha",
      passwordPlaceholder: "Digite sua senha",
    },
    requiredFields: "Por favor, preencha todos os campos",
    login: {
      title: "Login",
      submit: "Entrar",
      submitting: "Entrando...",
      success: "Login realizado com sucesso!",
      switchToRegister: "Cadastre-se",
    },
    register: {
      title: "Cadastro",
      confirmPasswordLabel: "Confirmar senha",
      confirmPasswordPlaceholder: "Digite a senha novamente",
      passwordMismatch: "As senhas não coincidem",
      submit: "Cadastrar",
      submitting: "Cadastrando...",
      success: "Cadastro realizado com sucesso!",
      switchToLogin: "Voltar ao login",
    },
  },
  profile: {
    title: "Editar Perfil",
    newPasswordLabel: "Nova Senha",
    newPasswordHint: "(deixe em branco para manter)",
    newPasswordPlaceholder: "Nova senha (opcional)",
    save: "Salvar Alterações",
    saving: "Salvando...",
    delete: "Excluir Perfil",
    usernameRequired: "O nome de usuário é obrigatório",
    updated: "Perfil atualizado com sucesso!",
  },
  avatar: {
    select: "Selecione seu avatar",
    next: "Próximo avatar",
    previous: "Avatar anterior",
    option: "Avatar {id}",
  },
  map: {
    play: "Jogar",
    moduleImageAlt: "mapa módulo {id}",
    modules: {
      selectors: "Módulo 1 - O Mago dos Seletores",
      colorsAndTypography: "Módulo 2 - Estilos de Texto Elficos",
    },
    moduleIntros: {
      selectors: {
        title: "A Magia dos Seletores",
        description:
          "Parece que o mago esta com dificuldade de encontrar sua biblioteca de poções. Ajude-o com a magia dos seletores, uma forma de escolher as extamente que você quer estilizar no mundo da web.",
      },
      colorsAndTypography: {
        title: "A Escrita dos Elfos",
        description:
          "Os elfos guardam sua história em pergaminhos, mas os textos perderam a beleza com o tempo. Ajude-os com a magia dos estilos de texto, uma forma de mudar as cores, as fontes e a aparência das palavras.",
      },
    },
    hud: {
      levelPrefix: "LV:",
      settings: "Configurações",
    },
    settings: {
      title: "Configurações",
      editProfile: "Editar Perfil",
      about: "Sobre",
      logout: "Sair",
    },
    about: {
      title: "Bem vindo a jornada dos estilos",
      description:
        "Você é um aprendiz das Folhas de Estilo em Cascata (ou CSS para os aventureiros mais experientes). Caminhe pelo mundo em busca dos pergaminhos antigos que contém os conhecimentos para estilizar tudo o que você imaginar no mundo da web. Treine seus conhecimentos ajudando magos e criaturas que encontrar pelo caminho.",
    },
    logout: {
      title: "Sair do jogo",
      message: "Tem certeza que deseja deslogar?",
      confirm: "Sair",
    },
    deleteAccount: {
      title: "Excluir perfil",
      message:
        "Tem certeza? Esta ação é irreversível e todos os seus dados serão removidos permanentemente.",
      confirm: "Excluir",
    },
  },
  phase: {
    label: "Fase {id}",
    objective: "Objetivo:",
    docHelp: "Se precisar de ajuda acesse a documentação oficial:",
    docButton: "Documentação",
    viewEvaluation: "Ver avaliação",
    correct: "Correto! Veja a avaliação da sua solução.",
    incorrect: "Não foi dessa vez. Tente novamente!",
    incorrectSelector: "Não foi dessa vez. Tente um seletor diferente!",
    invalidDeclaration: "Declaração inválida. Confira o formato propriedade: valor;",
    incorrectProperty: "Essa não é a propriedade desta fase.",
    incorrectValue: "Propriedade certa! Agora confira o valor.",
    evaluate: "Avaliar",
    evaluating: "Avaliando...",
    next: "Próxima Fase",
    backToMap: "Voltar ao Mapa",
    notFound: "Fase não encontrada.",
    paperAlt: "papel",
    sampleTitle: "Lorem Ipsum",
    sampleList: [
      "Dolor sit amet",
      "Consectetur adipiscing",
      "Sed do eiusmod",
      "Tempor incididunt",
      "Ut labore et dolore",
    ],
    sampleText:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
  evaluation: {
    title: "Avaliação",
    continue: "Continuar",
  },
  errors: {
    login: "Erro ao fazer login. Por favor, tente novamente.",
    register: "Erro ao cadastrar. Por favor, tente novamente.",
    logout: "Erro ao fazer logout",
    fetchUser: "Erro ao carregar dados do perfil",
    updateUser: "Erro ao atualizar perfil",
    deleteUser: "Erro ao excluir perfil",
    saveLevel: "Erro ao salvar fase",
    evaluateLevel: "Não foi possível avaliar sua resposta. Tente novamente.",
    fetchLevels: "Erro ao buscar fases do usuário",
    fetchLevel: "Erro ao buscar fase do usuário",
    updateLevel: "Erro ao atualizar fase",
    deleteLevel: "Erro ao excluir fase",
    updateUserLevel: "Erro ao atualizar o nível do usuário",
    unauthenticated: "Usuário não autenticado",
    invalidSelector: "Seletor inválido. Verifique a sintaxe.",
    providerMissing: "{hook} deve ser usado dentro de um {provider}",
    rootNotFound: "Elemento com id 'root' não encontrado no index.html.",
  },
} as const;

export const format = (template: string, params: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (placeholder, key: string) => String(params[key] ?? placeholder));
