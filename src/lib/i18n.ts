export type Lang = "pt" | "es" | "en";

export const LANGS: { code: Lang; label: string; flag: string }[] = [
  { code: "pt", label: "Português", flag: "🇧🇷" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "en", label: "English", flag: "🇺🇸" },
];

type Dict = Record<string, { pt: string; es: string; en: string }>;

const DICT: Dict = {
  appName: { pt: "EDUCAFACIL - TEA", es: "EDUCAFACIL - TEA", en: "EDUCAFACIL - TEA" },
  tagline: {
    pt: "Atividades adaptadas para crianças com TEA",
    es: "Actividades adaptadas para niños con TEA",
    en: "Adapted activities for children with ASD",
  },
  mixSubject: { pt: "Misturar matérias", es: "Mezclar asignaturas", en: "Mix subjects" },
  mixHint: {
    pt: "Combina questões de várias matérias na mesma apostila.",
    es: "Combina preguntas de varias asignaturas.",
    en: "Combines questions from several subjects.",
  },
  proTitle: { pt: "Recurso do plano Pro", es: "Función del plan Pro", en: "Pro plan feature" },
  proBody: {
    pt: "Esta matéria faz parte do plano Pro. Faça upgrade para desbloquear Ciências, História, Geografia e Inglês.",
    es: "Esta asignatura es del plan Pro. Actualiza para desbloquear.",
    en: "This subject is part of the Pro plan. Upgrade to unlock it.",
  },
  proUpgrade: { pt: "Quero ser PRO agora", es: "Quiero ser PRO ahora", en: "Get PRO now" },
  proUnlocked: { pt: "Plano Pro ativado!", es: "¡Plan Pro activado!", en: "Pro plan activated!" },
  proCtaTitle: {
    pt: "Desbloqueie TODO o potencial do EDUCAFACIL",
    es: "Desbloquea TODO el potencial de EDUCAFACIL",
    en: "Unlock the FULL power of EDUCAFACIL",
  },
  proCtaBody: {
    pt: "Ciências, História, Geografia e Inglês liberados + apoio visual IA ilimitado + apostilas sem marca d'água. Menos que um café por mês.",
    es: "Ciencias, Historia, Geografía e Inglés + apoyo visual IA ilimitado. Menos que un café al mes.",
    en: "Science, History, Geography & English + unlimited AI visuals. Less than a coffee a month.",
  },
  proCtaButton: { pt: "✨ Quero ser PRO", es: "✨ Quiero ser PRO", en: "✨ I want PRO" },
  proBadge: { pt: "PRO ATIVO", es: "PRO ACTIVO", en: "PRO ACTIVE" },
  proBenefit1: {
    pt: "4 matérias exclusivas (Ciências, História, Geografia, Inglês)",
    es: "4 asignaturas exclusivas",
    en: "4 exclusive subjects",
  },
  proBenefit2: {
    pt: "Apoio visual com IA ilimitado",
    es: "Apoyo visual IA ilimitado",
    en: "Unlimited AI visuals",
  },
  proBenefit3: {
    pt: "Apostilas em PDF sem marca d'água",
    es: "PDFs sin marca de agua",
    en: "PDFs without watermark",
  },
  proBenefit4: {
    pt: "Suporte prioritário para professores",
    es: "Soporte prioritario",
    en: "Priority support",
  },
  swapQuestion: { pt: "Trocar questão", es: "Cambiar pregunta", en: "Swap question" },
  showAnswers: { pt: "Mostrar respostas", es: "Mostrar respuestas", en: "Show answers" },
  hideAnswers: { pt: "Ocultar respostas", es: "Ocultar respuestas", en: "Hide answers" },
  studentName: { pt: "Nome do aluno", es: "Nombre del alumno", en: "Student name" },
  className: { pt: "Turma", es: "Grupo", en: "Class" },
  school: { pt: "Escola", es: "Escuela", en: "School" },
  email: { pt: "E-mail", es: "Correo", en: "Email" },
  password: { pt: "Senha", es: "Contraseña", en: "Password" },
  enter: { pt: "Entrar", es: "Entrar", en: "Sign in" },
  loading: { pt: "Carregando...", es: "Cargando...", en: "Loading..." },
  logout: { pt: "Sair", es: "Salir", en: "Log out" },
  generator: { pt: "Gerador", es: "Generador", en: "Generator" },
  curriculum: { pt: "Currículo", es: "Currículo", en: "Curriculum" },
  tips: { pt: "Dicas", es: "Consejos", en: "Tips" },
  newActivity: {
    pt: "Gerar nova atividade",
    es: "Generar nueva actividad",
    en: "Generate new activity",
  },
  chooseYearSubject: {
    pt: "Escolha o ano escolar e a disciplina.",
    es: "Elige el año escolar y la asignatura.",
    en: "Choose school year and subject.",
  },
  yearLabel: { pt: "1. Ano escolar", es: "1. Año escolar", en: "1. School year" },
  subjectLabel: { pt: "2. Disciplina", es: "2. Asignatura", en: "2. Subject" },
  pagesLabel: {
    pt: "3. Quantidade de páginas",
    es: "3. Cantidad de páginas",
    en: "3. Number of pages",
  },
  pagesHint: {
    pt: "Cada página contém 5 questões (2 págs = 10 q | 3 págs = 15 q | 4 págs = 20 q)",
    es: "Cada página contiene 5 preguntas (2 págs = 10 p | 3 págs = 15 p | 4 págs = 20 p)",
    en: "Each page contains 5 questions (2 pages = 10 q | 3 pages = 15 q | 4 pages = 20 q)",
  },
  generate: { pt: "Gerar atividade", es: "Generar actividad", en: "Generate activity" },
  generating: { pt: "Gerando…", es: "Generando…", en: "Generating…" },
  showAnswers: { pt: "Exibir gabarito", es: "Mostrar respuestas", en: "Show answer key" },
  hideAnswers: { pt: "Ocultar gabarito", es: "Ocultar respuestas", en: "Hide answer key" },
  showBg: { pt: "Com plano de fundo", es: "Con fondo", en: "With background" },
  hideBg: { pt: "Sem plano de fundo", es: "Sin fondo", en: "No background" },
  bgOptionLabel: {
    pt: "Plano de fundo no PDF",
    es: "Fondo de página en PDF",
    en: "PDF Background",
  },
  teacherTipsOption: {
    pt: "Dicas para o Professor/Responsável",
    es: "Consejos para el Profesor/Responsable",
    en: "Teacher/Parent Tips",
  },
  teacherTipsOptionHint: {
    pt: "Inclui uma seção no início da atividade com orientações de mediação pedagógica para cada questão.",
    es: "Incluye una sección al inicio de la actividad con orientaciones de mediación pedagógica para cada pregunta.",
    en: "Includes a section at the start of the activity with pedagogical mediation guidance for each question.",
  },
  teacherTipsTitle: {
    pt: "Dicas de Mediação para o Professor/Responsável",
    es: "Consejos de Mediación para el Profesor/Responsable",
    en: "Mediation Guidance for Teacher/Parent",
  },
  teacherTipsSubtitle: {
    pt: "Orientações para conduzir e adaptar cada atividade com o aluno com TEA:",
    es: "Orientaciones para conducir y adaptar cada actividad con el estudiante con TEA:",
    en: "Guidance for conducting and adapting each activity for students with ASD:",
  },
  showTeacherTips: {
    pt: "Com Dicas do Professor",
    es: "Con Consejos",
    en: "With Teacher Tips",
  },
  hideTeacherTips: {
    pt: "Sem Dicas do Professor",
    es: "Sin Consejos",
    en: "Without Teacher Tips",
  },
  regenerate: { pt: "Sortear outras", es: "Sortear otras", en: "Shuffle" },
  back: { pt: "Nova atividade", es: "Nueva actividad", en: "New activity" },
  ready: { pt: "Pronto para uso", es: "Listo para usar", en: "Ready to use" },
  downloadPdf: { pt: "Baixar PDF", es: "Descargar PDF", en: "Download PDF" },
  downloadWord: { pt: "Baixar Word", es: "Descargar Word", en: "Download Word" },
  question: { pt: "Questão", es: "Pregunta", en: "Question" },
  answer: { pt: "Resposta", es: "Respuesta", en: "Answer" },
  source: { pt: "Referência", es: "Referencia", en: "Reference" },
  teacherNote: { pt: "Apoio ao professor", es: "Apoyo al docente", en: "Teacher note" },
  visualSupport: { pt: "Apoio visual", es: "Apoyo visual", en: "Visual support" },
  generateVisual: { pt: "Gerar com IA", es: "Generar con IA", en: "Generate with AI" },
  uploadVisual: { pt: "Enviar imagem", es: "Subir imagen", en: "Upload image" },
  removeVisual: { pt: "Remover", es: "Quitar", en: "Remove" },
  locked: { pt: "Bloqueado", es: "Bloqueado", en: "Locked" },
  unlockTitle: {
    pt: "Desbloquear matéria",
    es: "Desbloquear asignatura",
    en: "Unlock subject",
  },
  unlockHint: {
    pt: "Digite a palavra-chave SOUPRO para gerar o seu código secundário de ativação.",
    es: "Escribe la palabra clave SOUPRO para generar tu código secundario de activación.",
    en: "Type the keyword SOUPRO to generate your secondary activation code.",
  },
  unlockHintStep2: {
    pt: "Digite o código secundário abaixo para ativar o seu acesso Pro.",
    es: "Escribe el código secundario abajo para activar tu acceso Pro.",
    en: "Type the secondary code below to activate your Pro access.",
  },
  yourCode: {
    pt: "Seu código de ativação",
    es: "Tu código de activación",
    en: "Your activation code",
  },
  generateCode: { pt: "Gerar código", es: "Generar código", en: "Generate code" },
  unlockCodeLabel: { pt: "Código de desbloqueio", es: "Código de desbloqueo", en: "Unlock code" },
  unlock: { pt: "Desbloquear PRO", es: "Desbloquear PRO", en: "Unlock PRO" },
  wrongCode: {
    pt: "Código incorreto. Verifique o e-mail usado no login.",
    es: "Código incorrecto.",
    en: "Wrong code.",
  },

  cancel: { pt: "Cancelar", es: "Cancelar", en: "Cancel" },
  footer: {
    pt: "Plataforma de Apoio à Educação Especial • © 2026",
    es: "Plataforma de Apoyo a la Educación Especial • © 2026",
    en: "Special Education Support Platform • © 2026",
  },
  worksheetTitle: {
    pt: "Apostila de atividades",
    es: "Cuadernillo de actividades",
    en: "Activity worksheet",
  },
  teacher: { pt: "Professor(a)", es: "Docente", en: "Teacher" },
  date: { pt: "Data", es: "Fecha", en: "Date" },
  page: { pt: "Página", es: "Página", en: "Page" },
  tipsTitle: {
    pt: "Dicas pedagógicas",
    es: "Consejos pedagógicos",
    en: "Teaching tips",
  },
  curriculumTitle: {
    pt: "Currículo referência (BNCC)",
    es: "Currículo de referencia (BNCC)",
    en: "Reference curriculum (BNCC)",
  },
};

export function t(key: keyof typeof DICT, lang: Lang): string {
  return DICT[key]?.[lang] ?? DICT[key]?.pt ?? String(key);
}

export function localize(
  text: { pt: string; es: string; en: string } | undefined | null,
  lang: Lang,
): string {
  if (!text) return "";
  return text[lang] ?? text.pt ?? "";
}

export const SUBJECT_NAMES: Record<string, Record<Lang, string>> = {
  port: { pt: "Língua Portuguesa", es: "Lengua Portuguesa", en: "Portuguese" },
  mat: { pt: "Matemática", es: "Matemáticas", en: "Mathematics" },
  cie: { pt: "Ciências", es: "Ciencias", en: "Science" },
  his: { pt: "História", es: "Historia", en: "History" },
  geo: { pt: "Geografia", es: "Geografía", en: "Geography" },
  art: { pt: "Artes", es: "Arte", en: "Arts" },
  ing: { pt: "Inglês", es: "Inglés", en: "English" },
  mix: { pt: "Matérias mistas", es: "Asignaturas mixtas", en: "Mixed subjects" },
};

export const YEAR_LABELS: Record<Lang, (n: number) => string> = {
  pt: (n) => `${n}º ano`,
  es: (n) => `${n}º año`,
  en: (n) => `Year ${n}`,
};
