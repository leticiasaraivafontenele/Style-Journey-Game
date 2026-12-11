export const messages = {
  auth: {
    loginSuccess: "Login realizado com sucesso!",
    logoutSuccess: "Logout realizado com sucesso!",
    tokenRefreshed: "Token renovado!",
    unauthenticated: "Não autenticado.",
    invalidToken: "Token inválido ou expirado.",
    invalidSession: "Sessão inválida ou expirada.",
    invalidCredentials: "E-mail ou senha inválidos.",
    forbidden: "Você não tem permissão para acessar este recurso.",
  },
  user: {
    created: "Usuário criado com sucesso!",
    updated: "Usuário atualizado com sucesso!",
    deleted: "Usuário excluído com sucesso!",
    notFound: "Usuário não encontrado.",
    emailTaken: "E-mail já cadastrado.",
    usernameTaken: "Nome de usuário já está em uso.",
  },
  level: {
    saved: "Nível salvo com sucesso!",
    evaluated: "Nível avaliado com sucesso!",
    updated: "Nível atualizado com sucesso!",
    deleted: "Nível excluído com sucesso!",
    notFound: "Nível não encontrado.",
    notFoundForUser: "Nível não encontrado para este usuário.",
    evaluationUnavailable: "Não foi possível avaliar sua resposta agora. Tente novamente em instantes.",
  },
  validation: {
    required: "{field} é obrigatório.",
    invalid: "{field} inválido.",
    emailRequired: "E-mail é obrigatório.",
    emailInvalid: "E-mail inválido.",
    usernameRequired: "Nome de usuário é obrigatório.",
    usernameMinLength: "O nome de usuário deve ter pelo menos {min} caracteres.",
    usernameMaxLength: "O nome de usuário deve ter no máximo {max} caracteres.",
    passwordRequired: "Senha é obrigatória.",
    passwordMinLength: "A senha deve ter pelo menos {min} caracteres.",
    avatarInvalid: "Avatar inválido.",
    levelInvalid: "Nível inválido.",
  },
  errors: {
    invalidData: "Dados inválidos.",
    invalidJson: "JSON inválido.",
    duplicateRecord: "Registro já existe.",
    routeNotFound: "Rota não encontrada.",
    internal: "Erro interno do servidor.",
  },
} as const;

export const format = (template: string, params: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (placeholder, key: string) => String(params[key] ?? placeholder));
