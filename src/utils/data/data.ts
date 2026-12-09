export interface Experience {
  id?: string;
  role: string;
  company: string;
  period: string;
  duration: string;
  location?: string;
  isCurrent?: boolean;
  description: string;
  bullets: string[];
  skills: string[];
  badgeColor?: string;
}

export interface Project {
  id?: string;
  number: string;
  title: string;
  headline: string;
  description: string;
  technologies: string[];
  techniques: string[];
  techList: string[];
  repoUrl: string;
  liveUrl?: string;
  isInteractive?: boolean;
  previewImage?: string;
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  location?: string;
  status: string;
  description: string;
  badge: string;
}

export interface Certification {
  name: string;
  issuer: string;
  category: string;
  image: string;
}

export interface Language {
  name: string;
  level: string;
  flag: string;
  nativeDescription: string;
}

export const portfolioData = {
  personal: {
    name: 'Hellen Cristina',
    fullName: 'Hellen Cristina Araújo da Silva',
    role: 'Desenvolvedora Front-end | Web',
    headline: 'Desenvolvedora Front-end | JavaScript | React | Next.js | TypeScript | Jest',
    location: 'São Paulo, Brasil',
    email: 'hellencrissaraujo28@gmail.com',
    linkedin: 'https://www.linkedin.com/in/hellen-cristina-araujo-da-silva',
    linkedinDisplay: 'linkedin.com/in/hellen-cristina-araujo-da-silva',
    github: 'https://github.com/HellenCristinaP',
    githubDisplay: 'github.com/HellenCristinaP',
    resumePdf: '/assets/aistudio/Profile__1__229863ec.pdf',
    avatar: '/hellen_avatar.png',
    originalMockup: '/assets/aistudio/Hellen_Cristina_8ab21b2e.png',
    quote:
      'Sou Estudante de Análise e Desenvolvimento de Sistemas na UNIMES e curso Engenharia Front-end na EBAC. Amo quando meu código se transforma em um site.',
    summary:
      'Tenho paixão em desenvolvimento Front-end, estou atualmente em transição de carreira, cursando Análise e Desenvolvimento de Sistemas e me especializando como Engenheira Front-end. Minha experiência prévia em funções administrativas me proporcionou valiosas soft skills em organização, resolução de problemas e comunicação estratégica. Busco aplicar meu conhecimento em HTML5, CSS3, JavaScript (ES6+), React, Next.js, SASS, Tailwind CSS, Jest e Git/GitHub para criar interfaces intuitivas e modernas. Meu objetivo é iniciar uma carreira sólida na área de tecnologia, contribuindo com minha dedicação e visão prática para equipes inovadoras.',
  },

  career: [
    {
      id: 'comunidade-cafe-bugado',
      role: 'Desenvolvedora Front-end Voluntária',
      company: 'Comunidade Café Bugado',
      period: 'novembro de 2026 - Presente',
      duration: '1 mês',
      location: 'Remoto',
      isCurrent: true,
      description:
        'Desenvolvendo soluções web com foco em React e Next.js.Contribuindo para a comunidade de desenvolvedores Café Bugado, resolvendo issues e implementando melhorias em projetos open-source.',
      bullets: [
        'Contribui para uma issue, onde era enviado o erro 404 duas vezes para o Sentry.',
      ],
      skills: ['Pensamento Crítico', 'Lógica de Programação', 'Resolução de Problemas', 'Comunicação Estratégica'],
    },
    {
      id: 'campb',
      role: 'Assistente Administrativo',
      company: 'Instituto Campb',
      period: 'setembro de 2025 - Presente',
      duration: '1 ano e 3 meses',
      location: 'Bertioga, São Paulo, Brasil',
      isCurrent: true,
      description:
        'Atuação administrativa com forte viés de resolução analítica de problemas e otimização de processos fiscais.',
      bullets: [
        'Criação de Memorandos para envio e conformidade de Notas Fiscais, organizando e auditando dados com pensamento crítico apurado.',
        'Atendimento telefônico corporativo e mediação estratégica de informações entre setores, aperfeiçoando habilidades de comunicação.',
        'Resolução de problemas operacionais: desenvolvimento de fórmulas e automações no Excel para previsão e alerta de vencimento de Notas Fiscais, prevenindo atrasos.',
      ],
      skills: ['Pensamento Crítico', 'Automação em Planilhas', 'Resolução de Problemas', 'Comunicação Estratégica', 'Gestão de NFs'],
    },
    {
      id: 'haikai',
      role: 'Atendente de Loja',
      company: 'Haikai Presentes',
      period: 'agosto de 2024 - março de 2025',
      duration: '8 meses',
      location: 'Barueri, São Paulo, Brasil',
      descripti:
        'Atendimento ao público e gestão de salão de vendas com foco em comunicação persuasiva e organização de produtos.',
      bullets: [
        'Comunicação estratégica e empática para compreender com precisão as necessidades de cada cliente e indicar a solução ideal.',
        'Organização estratégica de produtos, visual merchandising do salão e controle ágil de fluxo de caixa para a melhor experiência do usuário.',
        'Visão de oportunidade comercial para sugerir produtos complementares a partir do perfil de compra, elevando o ticket médio.',
      ],
      skills: ['Comunicação Estratégica', 'Organização de Loja & Caixa', 'Visão de Oportunidade', 'Atendimento Consultivo'],
    },
    {
      id: 'osasco-juco',
      role: 'Estagiária da Juventude Cívica de Osasco (JUCO)',
      company: 'Prefeitura do Município de Osasco (Policlínica Zona Norte)',
      period: 'junho de 2022 - novembro de 2023',
      duration: '1 ano e 6 meses',
      location: 'Osasco, São Paulo, Brasil',
      descripti:
        'Rotinas administrativas no setor de saúde pública com mentoria de novos funcionários e capacitação integral pela JUCO.',
      bullets: [
        'Execução de atividades administrativas na Policlínica Zona Norte com preenchimento rigoroso de relatórios para futuros laudos médicos.',
        'Agendamento de consultas médicas e gestão organizada de prontuários de pacientes.',
        'Atendimento telefônico e presencial humanizado a centenas de pacientes diariamente.',
        'Mentoria e treinamento prático de novos estagiários e colaboradores no fluxo de trabalho.',
        'Treinamento intensivo concluído na JUCO: Informática (Word e Excel), Língua Portuguesa e Etiqueta Corporativa.',
      ],
      skills: ['Treinamento de Equipe', 'Agendamento Médico', 'Empatia & Atendimento', 'Documentação & Laudos', 'Excel & Word'],
    },
  ] as Experience[],

  projects: [
    {
      id: 'cafe-bugado-eventos',
      number: '10/2026',
      title: 'Café Bugado - Eventos',
      headline: 'Comunidade Café Bugado',
      description: 'Comunidade Café Bugado · 10/2026 — Desenvolvendo soluções para issues.',
      technologies: [],
      techniques: ['Contribuição em issues'],
      techList: [],
      repoUrl: 'https://github.com/cafebugado/eventos',
      isInteractive: false,
    },
    {
      id: 'previsao-do-tempo',
      number: '10/2026',
      title: 'Previsão do Tempo',
      headline: 'DevClub',
      description:
        'DevClub · 10/2026. Aplicação hospedada no Render que informa a umidade, o clima e a temperatura atual da cidade digitada. Integra a API REST da OpenWeather usando JavaScript, lógica assíncrona e objetos JSON, e manipula o HTML para apresentar os dados. Utiliza a biblioteca .env para manter a chave da API fora do código. Inclui tratamento de erros para avisar sobre cidades ou entradas inválidas.',
      technologies: ['JavaScript', 'OpenWeather API', 'REST API', 'JSON', 'HTML', '.env'],
      techniques: ['Lógica assíncrona', 'Manipulação do DOM', 'Tratamento de erros'],
      techList: ['JavaScript', 'OpenWeather API', 'REST API', 'JSON', 'HTML', '.env'],
      repoUrl: 'https://github.com/HellenCristinaP/previsao_do_tempo',
      isInteractive: false,
    },
    {
      id: 'recoil-todo-list',
      number: '03/2026',
      title: 'Recoil To-do List',
      headline: 'EBAC',
      description:
        'EBAC · 03/2026. Aplicação de lista de tarefas desenvolvida com React, TypeScript e Recoil. As tarefas são armazenadas no Recoil e podem ser filtradas entre pendentes e concluídas. O projeto também explora conceitos de gerenciamento de estado úteis para entender o Zustand e utiliza módulos CSS para organizar os estilos por componente.',
      technologies: ['React', 'TypeScript', 'Recoil', 'CSS Modules'],
      techniques: ['Gerenciamento de estado', 'Filtros de tarefas'],
      techList: ['React', 'TypeScript', 'Recoil', 'CSS Modules'],
      repoUrl: 'https://github.com/HellenCristinaP/recoil_todolist',
      isInteractive: false,
    },
  ] as Project[],

  education: [
    {
      institution: 'Universidade Metropolitana de Santos (UNIMES)',
      degree: 'Curso Superior de Tecnologia (CST), Análise e Desenvolvimento de Sistemas',
      period: 'fevereiro de 2024 - dezembro de 2026',
      status: 'Em andamento (Graduação)',
      description:
        'Formação superior com ênfase em fundamentos de computação, estruturas de dados, banco de dados, engenharia de software e desenvolvimento de sistemas web.',
      badge: 'Graduação Tecnológica',
    },
    {
      institution: 'EBAC - Escola Britânica de Artes Criativas e Tecnologia',
      degree: 'Especialização Profissional em Engenharia Front-end',
      period: 'janeiro de 2026 - janeiro de 2028',
      status: 'Especialização Profissional',
      description:
        'Aprofundamento avançado em ecossistema front-end moderno: React, Next.js, TypeScript, Testes Automatizados (Jest / Cypress), arquitetura escalável e design systems.',
      badge: 'Especialização',
    },
  ] as Education[],

  certifications: [
    { name: 'HTML', issuer: 'Elas+ Tech', category: 'frontend', image: '/certificados/elas-tech-javascript.webp' },
    { name: 'Introdução ao JavaScript', issuer: 'Sololearn', category: 'frontend', image: '/certificados/introducao-ao-javascript.webp' },
    { name: 'JavaScript Intermediário', issuer: 'Sololearn', category: 'frontend', image: '/certificados/javascript-intermediario.webp' }
  ] as Certification[],

  languages: [
    { name: 'Português', level: 'Nativo', flag: '🇧🇷', nativeDescription: 'Língua materna com excelente comunicação verbal e escrita corporativa' },
    { name: 'Inglês', level: 'Limited Working', flag: '🇺🇸', nativeDescription: 'Leitura técnica de documentação, escrita e conversação profissional básica' },
    { name: 'Espanhol', level: 'Elementar', flag: '🇪🇸', nativeDescription: 'Compreensão básica de leitura e vocabulário' },
    { name: 'Russo', level: 'Elementar', flag: '🇷🇺', nativeDescription: 'Conhecimento introdutório do alfabeto e termos essenciais' },
  ] as Language[],

  skills: {
    frontend: ['JavaScript (ES6+)', 'React', 'Next.js', 'TypeScript', 'HTML5 Semântico', 'CSS3', 'Tailwind CSS', 'SASS / SCSS', 'Jest'],
    tools: ['Git & GitHub', 'Vite', 'VS Code', 'Excel Avançado', 'Figma', 'BEM Methodology', 'REST APIs'],
    soft: [
      'Pensamento Crítico',
      'Comunicação Estratégica',
      'Organização de Processos',
      'Resolução de Problemas',
      'Capacidade de Aprendizado Rápido',
      'Trabalho em Equipe e Empatia',
    ],
  },
};
