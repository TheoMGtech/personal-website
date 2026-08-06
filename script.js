const state = {
  lang: localStorage.getItem('portfolio-lang') || 'pt',
  theme: localStorage.getItem('portfolio-theme') || 'dark',
  filter: 'all'
};

const translations = {
  pt: {
    'nav.about': 'Sobre',
    'nav.experience': 'Experiência',
    'nav.projects': 'Projetos',
    'nav.skills': 'Competências',
    'nav.achievements': 'Conquistas',
    'nav.contact': 'Contato',
    'hero.availability': 'Aberto a oportunidades de estágio, desenvolvimento e projetos',
    'hero.eyebrow': 'SOFTWARE • DADOS • INTELIGÊNCIA ARTIFICIAL',
    'hero.title': 'Eu transformo problemas complexos em sistemas que funcionam.',
    'hero.lead':
      'Sou Theo Martins, analista programador e estudante da Germinare Tech. Construo soluções backend, automações corporativas, produtos orientados por dados e experiências com IA — unindo visão de negócio, profundidade técnica e senso de responsabilidade.',
    'hero.ctaProjects': 'Explorar projetos',
    'hero.ctaResume': 'Ver currículo',
    'hero.location': 'São Paulo, Brasil',
    'hero.role': 'Backend • Dados • IA',
    'hero.card1Label': 'FOCO',
    'hero.card1Value': 'Engenharia de Software',
    'hero.card2Label': 'MENTALIDADE',
    'hero.card2Value': 'Visão + execução',
    'metrics.gpa': 'GPA acadêmico',
    'metrics.selection': 'candidatos no processo de ingresso',
    'metrics.impact': 'em perdas mensais prevenidas por regras automatizadas',
    'metrics.podiums': 'pódios em uma temporada de kart',
    'trust.label': 'TRAJETÓRIA CONSTRUÍDA EM',
    'about.eyebrow': 'SOBRE MIM',
    'about.title': 'Curiosidade de inventor. Disciplina de engenheiro. Mentalidade de dono.',
    'about.p1':
      'Minha história começou com a vontade de entender como as coisas funcionam. Filmes de ficção científica despertaram perguntas; um foguete de garrafa PET transformou essas perguntas em experimento; e a programação tornou-se a ferramenta com que hoje construo sistemas reais.',
    'about.p2':
      'Fui selecionado para a Germinare Tech após um processo competitivo e aprendi programação desde o início para participar de um hackathon. Desde então, avancei de projetos acadêmicos para o desenvolvimento de soluções corporativas na JBS, trabalhando com regras de negócio, bancos de dados, integrações e automação de processos.',
    'about.p3':
      'O que me diferencia não é apenas saber programar: é conseguir compreender o problema, conversar com pessoas de negócio, estruturar uma solução, executar com profundidade e assumir responsabilidade pelo resultado.',
    'about.principle1': 'Ownership',
    'about.principle2': 'Aprendizado rápido',
    'about.principle3': 'Pensamento sistêmico',
    'about.principle4': 'Comunicação clara',
    'about.photoCaption':
      'Registro na JBS em uma vivência conectada à formação técnica e ao ambiente corporativo.',
    'about.photoSource': 'Ver reportagem no Metrópoles',
    'experience.eyebrow': 'EXPERIÊNCIA',
    'experience.title': 'Da formação técnica ao ambiente corporativo.',
    'experience.intro':
      'Uma trajetória acelerada por responsabilidade real, colaboração e contato direto com sistemas críticos.',
    'common.present': 'presente',
    'experience.jbsRole': 'Analista Programador',
    'experience.jbsText':
      'Desenvolvimento e manutenção de soluções corporativas para operações industriais, com foco em regras de negócio, ERP, estoque, contabilização, pedidos, integrações e confiabilidade de dados.',
    'experience.jbsBullet1':
      'Automação de controles e validações que contribuíram para prevenir perdas operacionais relevantes.',
    'experience.jbsBullet2':
      'Atuação com C#, SQL, procedures, APIs, XML, bancos relacionais e análise de processos ponta a ponta.',
    'experience.jbsBullet3':
      'Comunicação com usuários e áreas de negócio para transformar regras complexas em soluções utilizáveis.',
    'experience.schoolRole': 'Ensino Médio Técnico — Dados e Sistemas',
    'experience.schoolText':
      'Formação intensiva em Análise de Dados e Desenvolvimento de Sistemas, com bolsa integral por mérito, projetos interdisciplinares e contato contínuo com desafios empresariais.',
    'experience.lalaRole': 'LALíder',
    'experience.lalaText':
      'Participação em uma comunidade latino-americana de liderança, com atuação em inglês, colaboração multicultural e foco em ampliar o acesso a oportunidades.',
    'experience.previousDate': 'Experiência anterior',
    'experience.pizzeriaRole': 'Auxiliar de Cozinha',
    'experience.pizzeriaText':
      'Rotina de alta demanda envolvendo preparação, organização, estoque e qualidade — experiência que fortaleceu disciplina, agilidade e trabalho em equipe.',
    'projects.eyebrow': 'PROJETOS SELECIONADOS',
    'projects.title': 'Produtos, dados e sistemas construídos para resolver problemas reais.',
    'projects.intro':
      'Alguns trabalhos são públicos; outros são apresentados como estudos de caso para preservar informações corporativas.',
    'projects.filterAll': 'Todos',
    'projects.filterEnterprise': 'Corporativo',
    'projects.filterAI': 'Dados & IA',
    'projects.filterProduct': 'Produto',
    'projects.filterAcademic': 'Acadêmico',
    'projects.githubCta': 'Ver todos os repositórios no GitHub',
    'skills.eyebrow': 'COMPETÊNCIAS',
    'skills.title': 'Capacidade técnica com visão de produto e negócio.',
    'skills.backendTitle': 'Backend & Arquitetura',
    'skills.backendText':
      'APIs, regras de negócio, integrações, autenticação, processamento assíncrono e desenho de serviços confiáveis.',
    'skills.dataTitle': 'Dados & Inteligência Artificial',
    'skills.dataText':
      'Modelagem, ETL, análise, redes neurais, automação, RPA e aplicações com modelos generativos.',
    'skills.databaseTitle': 'Bancos de Dados',
    'skills.databaseText':
      'Modelagem relacional, procedures, triggers, integridade, CDC, performance, auditoria e consistência transacional.',
    'skills.frontendTitle': 'Frontend & Experiência',
    'skills.frontendText':
      'Interfaces responsivas e funcionais para traduzir sistemas complexos em experiências claras.',
    'skills.devopsTitle': 'DevOps & Entrega',
    'skills.devopsText':
      'Ambientes reproduzíveis, deploy, versionamento, integração contínua e organização de trabalho.',
    'skills.peopleTitle': 'Liderança & Colaboração',
    'skills.peopleText':
      'Ownership, comunicação assertiva, priorização, facilitação de decisões e apoio técnico a equipes.',
    'achievements.eyebrow': 'CONQUISTAS',
    'achievements.title': 'Resultados que mostram consistência dentro e fora do código.',
    'achievements.intro':
      'Competições acadêmicas, liderança e automobilismo desenvolveram a mesma habilidade central: manter clareza e precisão sob pressão.',
    'achievements.obrTitle': 'Bronze Nacional — Olimpíada Brasileira de Robótica',
    'achievements.obrText':
      'Top 4% entre aproximadamente 190 mil estudantes em engenharia e programação.',
    'achievements.obiTitle': 'Olimpíada Brasileira de Informática',
    'achievements.obiText':
      'Classificação nacional entre os melhores 19% na modalidade de programação.',
    'achievements.kangarooTitle': 'Bronze Nacional — Canguru de Matemática',
    'achievements.kangarooText': 'Reconhecimento por lógica, raciocínio e resolução de problemas.',
    'achievements.rocketTitle': 'Foguete da OBA — Medalha de Ouro',
    'achievements.rocketText':
      'Projeto liderado desde protótipos que falharam até um lançamento estável baseado em aerodinâmica aplicada.',
    'achievements.kartTitle': 'Campeão de temporada e 7 pódios no KWR Kart',
    'achievements.kartText':
      'Competição financiada com recursos do próprio trabalho, combinando disciplina, análise e controle sob pressão.',
    'achievements.schoolTitle': 'Destaque acadêmico',
    'achievements.schoolText':
      'GPA 9,21/10 e reconhecimento como melhor aluno do 9º ano entre 77 estudantes.',
    'human.eyebrow': 'ALÉM DO CÓDIGO',
    'human.title': 'O lado humano que sustenta a performance.',
    'human.intro':
      'Tecnologia é o meu meio. Curiosidade, responsabilidade e impacto são o que orientam minhas escolhas.',
    'human.kartTitle': 'Precisão em movimento',
    'human.kartText':
      'No kart, encontro calma em meio à velocidade. A pista me ensina a tomar decisões rápidas sem perder consistência — a mesma postura que levo para sistemas críticos.',
    'human.lalaTitle': 'Liderança que cria acesso',
    'human.lalaText':
      'Acredito que talento está em todos os lugares, mas oportunidade não. Quero usar tecnologia, educação e liderança para construir pontes.',
    'human.scifiTitle': 'Da ficção para a função',
    'human.scifiText':
      'Ficção científica não é fuga da realidade: é uma lente para imaginar o que a engenharia ainda pode tornar possível.',
    'education.eyebrow': 'FORMAÇÃO',
    'education.title': 'Base acadêmica forte, aprendizado aplicado.',
    'education.school': 'Instituto J&F — Germinare Tech',
    'education.course': 'Ensino Médio Técnico em Análise de Dados e Desenvolvimento de Sistemas',
    'education.description':
      'Bolsa integral por mérito. Formação orientada a resultados, projetos empresariais, programação, dados, inteligência artificial e trabalho em equipe.',
    'education.location': 'São Paulo, Brasil',
    'education.continuous': 'Contínuo',
    'education.selfTitle': 'Formação complementar e estudo independente',
    'education.selfText':
      'Aprofundamento em engenharia de software, bancos de dados, IA, DevOps, matemática, física, liderança e inglês.',
    'gallery.eyebrow': 'GALERIA PROFISSIONAL',
    'gallery.title': 'Momentos que conectam trajetória, equipe e execução.',
    'gallery.intro':
      'Registros de apresentações, feiras de tecnologia e experiências que mostram como construo e aprendo com outras pessoas.',
    'gallery.caption1':
      'Apresentação sobre trajetória e oportunidades em tecnologia, com Adriano Toro, Carlos Eduardo Gomes e Joacir Bavaresco.',
    'gallery.caption2':
      'Feira de tecnologia com colegas da Germinare Tech, apresentando o projeto Kronos.',
    'gallery.caption3':
      'Feira de tecnologia com colegas da Germinare Tech, apresentando o projeto Héstia.',
    'contact.eyebrow': 'VAMOS CONVERSAR',
    'contact.title': 'Procuro problemas difíceis, times ambiciosos e espaço para construir.',
    'contact.text':
      'Estou aberto a oportunidades em desenvolvimento de software, backend, dados, IA, automação e projetos de tecnologia com impacto real.',
    'contact.emailCta': 'Enviar e-mail',
    'contact.copyCta': 'Copiar e-mail',
    'footer.tagline': 'Software, dados, IA e engenharia aplicada.',
    'footer.rights': 'Todos os direitos reservados.',
    'footer.backTop': 'Voltar ao topo ↑',
    'toast.copied': 'E-mail copiado para a área de transferência.',
    'modal.challenge': 'Desafio',
    'modal.solution': 'Solução',
    'modal.impact': 'Impacto e aprendizado',
    'modal.close': 'Fechar',
    'project.case': 'Ver estudo de caso',
    'project.github': 'GitHub',
    'project.demo': 'Demo',
    'project.private': 'Projeto privado',
    'project.ongoing': 'Em desenvolvimento',
    'project.completed': 'Concluído'
  },
  en: {
    'nav.about': 'About',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.achievements': 'Achievements',
    'nav.contact': 'Contact',
    'hero.availability': 'Open to internships, development roles and technology projects',
    'hero.eyebrow': 'SOFTWARE • DATA • ARTIFICIAL INTELLIGENCE',
    'hero.title': 'I turn complex problems into systems that work.',
    'hero.lead':
      'I am Theo Martins, an analyst programmer and Germinare Tech student. I build backend solutions, corporate automations, data-driven products and AI experiences — combining business understanding, technical depth and ownership.',
    'hero.ctaProjects': 'Explore projects',
    'hero.ctaResume': 'View résumé',
    'hero.location': 'São Paulo, Brazil',
    'hero.role': 'Backend • Data • AI',
    'hero.card1Label': 'FOCUS',
    'hero.card1Value': 'Software Engineering',
    'hero.card2Label': 'MINDSET',
    'hero.card2Value': 'Vision + execution',
    'metrics.gpa': 'academic GPA',
    'metrics.selection': 'applicants in the admission process',
    'metrics.impact': 'in monthly losses prevented through automated rules',
    'metrics.podiums': 'podiums in one karting season',
    'trust.label': 'A JOURNEY BUILT AT',
    'about.eyebrow': 'ABOUT ME',
    'about.title': 'An inventor’s curiosity. An engineer’s discipline. An owner’s mindset.',
    'about.p1':
      'My story began with the desire to understand how things work. Science fiction sparked questions; a PET-bottle rocket turned those questions into an experiment; and programming became the tool I now use to build real systems.',
    'about.p2':
      'I was selected for Germinare Tech through a competitive process and learned programming from scratch to compete in a hackathon. Since then, I have moved from academic projects to corporate software development at JBS, working with business rules, databases, integrations and process automation.',
    'about.p3':
      'What sets me apart is not only the ability to code. It is the ability to understand the problem, communicate with business teams, structure a solution, execute with depth and take responsibility for the outcome.',
    'about.principle1': 'Ownership',
    'about.principle2': 'Fast learning',
    'about.principle3': 'Systems thinking',
    'about.principle4': 'Clear communication',
    'about.photoCaption':
      'Photo at JBS in an experience connected to technical education and the corporate environment.',
    'about.photoSource': 'Read the Metrópoles article',
    'experience.eyebrow': 'EXPERIENCE',
    'experience.title': 'From technical education to enterprise systems.',
    'experience.intro':
      'A journey accelerated by real responsibility, collaboration and direct work with critical systems.',
    'common.present': 'present',
    'experience.jbsRole': 'Analyst Programmer',
    'experience.jbsText':
      'Development and maintenance of corporate solutions for industrial operations, focused on business rules, ERP, inventory, accounting, orders, integrations and data reliability.',
    'experience.jbsBullet1':
      'Automated controls and validations that helped prevent significant operational losses.',
    'experience.jbsBullet2':
      'Work with C#, SQL, stored procedures, APIs, XML, relational databases and end-to-end process analysis.',
    'experience.jbsBullet3':
      'Collaboration with users and business teams to translate complex rules into usable solutions.',
    'experience.schoolRole': 'Technical High School — Data & Systems',
    'experience.schoolText':
      'Intensive education in Data Analysis and Systems Development, with a full merit scholarship, interdisciplinary projects and continuous exposure to business challenges.',
    'experience.lalaRole': 'LALíder',
    'experience.lalaText':
      'Part of a Latin American leadership community, working in English, collaborating across cultures and focusing on expanding access to opportunities.',
    'experience.previousDate': 'Previous experience',
    'experience.pizzeriaRole': 'Kitchen Assistant',
    'experience.pizzeriaText':
      'High-volume work involving preparation, organization, inventory and quality — an experience that strengthened discipline, speed and teamwork.',
    'projects.eyebrow': 'SELECTED PROJECTS',
    'projects.title': 'Products, data and systems built to solve real problems.',
    'projects.intro':
      'Some projects are public; others are presented as case studies to protect corporate information.',
    'projects.filterAll': 'All',
    'projects.filterEnterprise': 'Enterprise',
    'projects.filterAI': 'Data & AI',
    'projects.filterProduct': 'Product',
    'projects.filterAcademic': 'Academic',
    'projects.githubCta': 'View all repositories on GitHub',
    'skills.eyebrow': 'SKILLS',
    'skills.title': 'Technical capability with product and business awareness.',
    'skills.backendTitle': 'Backend & Architecture',
    'skills.backendText':
      'APIs, business rules, integrations, authentication, asynchronous processing and reliable service design.',
    'skills.dataTitle': 'Data & Artificial Intelligence',
    'skills.dataText':
      'Modeling, ETL, analytics, neural networks, automation, RPA and generative AI applications.',
    'skills.databaseTitle': 'Databases',
    'skills.databaseText':
      'Relational modeling, procedures, triggers, integrity, CDC, performance, auditing and transactional consistency.',
    'skills.frontendTitle': 'Frontend & Experience',
    'skills.frontendText':
      'Responsive and functional interfaces that translate complex systems into clear experiences.',
    'skills.devopsTitle': 'DevOps & Delivery',
    'skills.devopsText':
      'Reproducible environments, deployment, version control, continuous integration and work organization.',
    'skills.peopleTitle': 'Leadership & Collaboration',
    'skills.peopleText':
      'Ownership, assertive communication, prioritization, decision facilitation and technical support for teams.',
    'achievements.eyebrow': 'ACHIEVEMENTS',
    'achievements.title': 'Results that demonstrate consistency inside and outside code.',
    'achievements.intro':
      'Academic competitions, leadership and motorsport developed the same core ability: staying clear and precise under pressure.',
    'achievements.obrTitle': 'National Bronze — Brazilian Robotics Olympiad',
    'achievements.obrText':
      'Top 4% among approximately 190,000 students in engineering and programming.',
    'achievements.obiTitle': 'Brazilian Olympiad in Informatics',
    'achievements.obiText': 'National ranking among the top 19% in programming.',
    'achievements.kangarooTitle': 'National Bronze — Kangaroo Mathematics',
    'achievements.kangarooText': 'Recognition in logic, reasoning and problem solving.',
    'achievements.rocketTitle': 'Brazilian Astronomy Olympiad Rocket — Gold Medal',
    'achievements.rocketText':
      'Led the project from failed prototypes to a stable launch based on applied aerodynamics.',
    'achievements.kartTitle': 'Season champion and 7 podiums in KWR Kart',
    'achievements.kartText':
      'Self-funded competition combining discipline, analysis and control under pressure.',
    'achievements.schoolTitle': 'Academic distinction',
    'achievements.schoolText':
      '9.21/10 GPA and recognized as the top 9th-grade student among 77 peers.',
    'human.eyebrow': 'BEYOND CODE',
    'human.title': 'The human side behind performance.',
    'human.intro':
      'Technology is my medium. Curiosity, responsibility and impact guide my decisions.',
    'human.kartTitle': 'Precision in motion',
    'human.kartText':
      'In karting, I find calm inside speed. The track teaches me to make fast decisions without losing consistency — the same approach I bring to critical systems.',
    'human.lalaTitle': 'Leadership that expands access',
    'human.lalaText':
      'I believe talent is everywhere, but opportunity is not. I want to use technology, education and leadership to build bridges.',
    'human.scifiTitle': 'From fiction to function',
    'human.scifiText':
      'Science fiction is not an escape from reality; it is a lens through which I imagine what engineering can make possible.',
    'education.eyebrow': 'EDUCATION',
    'education.title': 'Strong academic foundations, applied learning.',
    'education.school': 'Instituto J&F — Germinare Tech',
    'education.course': 'Technical High School in Data Analysis and Systems Development',
    'education.description':
      'Full merit scholarship. Results-oriented training in business projects, programming, data, artificial intelligence and teamwork.',
    'education.location': 'São Paulo, Brazil',
    'education.continuous': 'Ongoing',
    'education.selfTitle': 'Supplementary education and independent study',
    'education.selfText':
      'Continued study in software engineering, databases, AI, DevOps, mathematics, physics, leadership and English.',
    'gallery.eyebrow': 'PROFESSIONAL GALLERY',
    'gallery.title': 'Moments connecting journey, teamwork and execution.',
    'gallery.intro':
      'Records from presentations, technology fairs and experiences that show how I build and learn with other people.',
    'gallery.caption1':
      'Presentation about career paths and opportunities in technology, with Adriano Toro, Carlos Eduardo Gomes and Joacir Bavaresco.',
    'gallery.caption2':
      'Technology fair with Germinare Tech classmates, presenting the Kronos project.',
    'gallery.caption3':
      'Technology fair with Germinare Tech classmates, presenting the Héstia project.',
    'contact.eyebrow': 'LET’S CONNECT',
    'contact.title': 'I am looking for hard problems, ambitious teams and room to build.',
    'contact.text':
      'I am open to opportunities in software development, backend, data, AI, automation and technology projects with real impact.',
    'contact.emailCta': 'Send e-mail',
    'contact.copyCta': 'Copy e-mail',
    'footer.tagline': 'Software, data, AI and applied engineering.',
    'footer.rights': 'All rights reserved.',
    'footer.backTop': 'Back to top ↑',
    'toast.copied': 'E-mail copied to clipboard.',
    'modal.challenge': 'Challenge',
    'modal.solution': 'Solution',
    'modal.impact': 'Impact and learning',
    'modal.close': 'Close',
    'project.case': 'View case study',
    'project.github': 'GitHub',
    'project.demo': 'Live demo',
    'project.private': 'Private project',
    'project.ongoing': 'In development',
    'project.completed': 'Completed'
  }
};

const projects = [
  {
    id: 'corporate-systems',
    featured: true,
    category: ['enterprise'],
    statusKey: 'project.ongoing',
    year: '2024 — 2026',
    title: { pt: 'Sistemas Industriais Corporativos', en: 'Corporate Industrial Systems' },
    description: {
      pt: 'Evolução de fluxos críticos de ERP para operações industriais, envolvendo estoque, contabilização, pedidos, validações, integrações e rastreabilidade.',
      en: 'Evolution of critical ERP workflows for industrial operations, involving inventory, accounting, orders, validations, integrations and traceability.'
    },
    impact: {
      pt: 'Impacto: automações associadas à prevenção de aproximadamente R$ 500 mil em perdas mensais.',
      en: 'Impact: automations associated with preventing approximately R$ 500,000 in monthly losses.'
    },
    tags: ['C#', 'SQL', 'Oracle', 'ERP', 'XML', 'APIs'],
    accent: 'rgba(255,122,51,.25)',
    private: true,
    challenge: {
      pt: 'Processos industriais reúnem regras financeiras, estoque, datas, aprovações e integrações entre sistemas. Pequenas inconsistências podem gerar perdas e retrabalho.',
      en: 'Industrial processes combine financial rules, inventory, dates, approvals and integrations. Small inconsistencies can create losses and rework.'
    },
    solution: {
      pt: 'Implementei e evoluí validações, procedures, telas e integrações, sempre conectando a regra de negócio ao comportamento técnico e aos cenários de teste.',
      en: 'I implemented and evolved validations, procedures, interfaces and integrations, consistently connecting business rules to technical behavior and test scenarios.'
    },
    learning: {
      pt: 'Aprofundamento em confiabilidade transacional, leitura de sistemas legados, comunicação com usuários e responsabilidade sobre software corporativo.',
      en: 'Deeper experience in transactional reliability, legacy systems, user communication and ownership of corporate software.'
    }
  },
  {
    id: 'kronos',
    category: ['enterprise', 'ai', 'academic'],
    statusKey: 'project.completed',
    year: '2025',
    title: {
      pt: 'Kronos — Gestão Inteligente de Tarefas',
      en: 'Kronos — Intelligent Workforce Management'
    },
    description: {
      pt: 'Sistema de gestão de trabalho com backend e infraestrutura de dados projetados para priorização, realocação automática e sincronização em tempo real.',
      en: 'Workforce management system with backend and data infrastructure designed for prioritization, automated reassignment and real-time synchronization.'
    },
    impact: {
      pt: 'Destaques: FastAPI, PostgreSQL, Redis, CDC, procedures, triggers e automação de coleta de conteúdo.',
      en: 'Highlights: FastAPI, PostgreSQL, Redis, CDC, procedures, triggers and automated content collection.'
    },
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'CDC', 'RPA'],
    accent: 'rgba(91,184,255,.25)',
    private: true,
    challenge: {
      pt: 'Organizar tarefas, ausências, prioridades e dados legados sem comprometer consistência ou velocidade de atualização.',
      en: 'Organize tasks, absences, priorities and legacy data without compromising consistency or update speed.'
    },
    solution: {
      pt: 'Arquitetura de banco, API, notificações assíncronas, regras de realocação por competência e um mecanismo próprio de Change Data Capture.',
      en: 'Database architecture, API, asynchronous notifications, skill-based reassignment rules and a custom Change Data Capture mechanism.'
    },
    learning: {
      pt: 'O projeto consolidou minha capacidade de construir infraestrutura complexa, não apenas interfaces ou protótipos.',
      en: 'The project consolidated my ability to build complex infrastructure, not only interfaces or prototypes.'
    }
  },
  {
    id: 'neuroanalytics',
    category: ['ai', 'product'],
    statusKey: 'project.ongoing',
    year: '2026',
    title: { pt: 'NeuroAnalytics Swift', en: 'NeuroAnalytics Swift' },
    description: {
      pt: 'Aplicação com duas redes neurais para análise de sentimento e categorização de avaliações de lojas, produtos e atendimento.',
      en: 'Application with two neural networks for sentiment analysis and categorization of store, product and customer-service reviews.'
    },
    impact: {
      pt: 'Ecossistema full-stack containerizado, com frontend React, API FastAPI e banco PostgreSQL.',
      en: 'Containerized full-stack ecosystem with React frontend, FastAPI API and PostgreSQL database.'
    },
    tags: ['React', 'FastAPI', 'Neural Networks', 'PostgreSQL', 'Docker'],
    accent: 'rgba(87,212,155,.22)',
    github: 'https://github.com/TheoMGtech/neuroanalytics-swift',
    challenge: {
      pt: 'Transformar milhares de avaliações textuais em sinais úteis para decisões sobre qualidade, atendimento e produtos.',
      en: 'Turn thousands of text reviews into useful signals for decisions about quality, customer service and products.'
    },
    solution: {
      pt: 'Arquitetura em três camadas com modelos de IA, API para inferência e uma interface de exploração dos resultados.',
      en: 'Three-layer architecture with AI models, an inference API and an interface for exploring results.'
    },
    learning: {
      pt: 'Integração entre ciência de dados, engenharia de software, produto e DevOps.',
      en: 'Integration of data science, software engineering, product and DevOps.'
    }
  },
  {
    id: 'hestia',
    category: ['product', 'ai'],
    statusKey: 'project.completed',
    year: '2024',
    title: { pt: 'Héstia — Moradia Universitária', en: 'Héstia — Student Housing' },
    description: {
      pt: 'Plataforma criada para aproximar estudantes em busca de moradia acessível de pessoas com espaços disponíveis e colegas compatíveis.',
      en: 'Platform created to connect students seeking affordable housing with available hosts and compatible roommates.'
    },
    impact: {
      pt: 'Co-fundador e líder de desenvolvimento; primeira base com 69 usuários antes da descontinuação.',
      en: 'Co-founder and lead developer; acquired an initial base of 69 users before discontinuation.'
    },
    tags: ['Product', 'Full Stack', 'AI', 'Leadership', 'User Research'],
    accent: 'rgba(255,190,92,.22)',
    private: true,
    challenge: {
      pt: 'O custo e a dificuldade de encontrar moradia próxima à universidade limitam o acesso à educação.',
      en: 'The cost and difficulty of finding housing near universities restrict access to education.'
    },
    solution: {
      pt: 'Definição de produto, coordenação entre desenvolvimento e dados, protótipo funcional e recomendação orientada por compatibilidade.',
      en: 'Product definition, coordination between development and data teams, a functional prototype and compatibility-based recommendations.'
    },
    learning: {
      pt: 'Aprendi a equilibrar missão social, experiência do usuário, viabilidade técnica e liderança de equipe.',
      en: 'I learned to balance social mission, user experience, technical feasibility and team leadership.'
    }
  },
  {
    id: 'chat-gabarito',
    category: ['ai', 'product', 'academic'],
    statusKey: 'project.completed',
    year: '2025',
    title: { pt: 'Chat Gabarito — Assistente com IA', en: 'Chat Gabarito — AI Assistant' },
    description: {
      pt: 'Chat em tempo real com assistente Gemini, respostas em áudio e um segundo modelo que avalia a qualidade das respostas geradas.',
      en: 'Real-time chat with a Gemini assistant, audio responses and a second model that evaluates generated-answer quality.'
    },
    impact: {
      pt: 'WebSockets, integração de IA, Text-to-Speech e deploy de uma experiência inspirada em mensageiros.',
      en: 'WebSockets, AI integration, Text-to-Speech and deployment of a messenger-inspired experience.'
    },
    tags: ['Flask', 'Socket.IO', 'LangChain', 'Gemini', 'TTS'],
    accent: 'rgba(147,112,255,.24)',
    github: 'https://github.com/TheoMGtech/chat-gabarito',
    demo: 'https://chat-gabarito.onrender.com/',
    challenge: {
      pt: 'Criar uma conversa fluida entre usuário, atendente e IA, com respostas avaliadas e opção de áudio.',
      en: 'Create a fluid conversation between user, human agent and AI, with evaluated answers and audio support.'
    },
    solution: {
      pt: 'Arquitetura Flask-SocketIO, integração com Gemini via LangChain, geração de áudio e avaliação por um modelo juiz.',
      en: 'Flask-SocketIO architecture, Gemini integration through LangChain, audio generation and evaluation by a judge model.'
    },
    learning: {
      pt: 'Comunicação em tempo real, orquestração de modelos e design de interações com IA.',
      en: 'Real-time communication, model orchestration and AI interaction design.'
    }
  },
  {
    id: 'brain-chatgpt',
    category: ['ai', 'product', 'academic'],
    statusKey: 'project.completed',
    year: '2025',
    title: { pt: 'A Dívida Cognitiva da IA', en: 'The Cognitive Debt of AI' },
    description: {
      pt: 'SPA interativa que transforma um artigo científico sobre uso de IA e cognição em uma experiência visual, pesquisável e acessível.',
      en: 'Interactive SPA that turns a research paper on AI use and cognition into a visual, searchable and accessible experience.'
    },
    impact: {
      pt: 'Visualizações com Chart.js, pesquisa no conteúdo, análise com Gemini e leitor de texto.',
      en: 'Chart.js visualizations, content search, Gemini-powered analysis and text-to-speech.'
    },
    tags: ['JavaScript', 'Tailwind', 'Chart.js', 'Gemini', 'Accessibility'],
    accent: 'rgba(91,184,255,.26)',
    github: 'https://github.com/TheoMGtech/Your-Brain-on-ChatGPT',
    demo: 'https://your-brain-on-chat-gpt.vercel.app/',
    challenge: {
      pt: 'Artigos científicos densos afastam leitores e dificultam a exploração de evidências complexas.',
      en: 'Dense research papers can discourage readers and make complex evidence difficult to explore.'
    },
    solution: {
      pt: 'Narrativa por seções, gráficos interativos, pesquisa, recursos de áudio e geração de perguntas para debate.',
      en: 'Section-based narrative, interactive charts, search, audio features and generated debate questions.'
    },
    learning: {
      pt: 'Comunicação científica, acessibilidade e transformação de conteúdo linear em produto interativo.',
      en: 'Science communication, accessibility and turning linear content into an interactive product.'
    }
  },
  {
    id: 'fleet',
    category: ['enterprise', 'product', 'academic'],
    statusKey: 'project.ongoing',
    year: '2026',
    title: { pt: 'Gestão de Frota Contratada — TCC', en: 'Contracted Fleet Management — Capstone' },
    description: {
      pt: 'Ecossistema web, mobile e backend para gestão de corridas, fornecedores, motoristas, veículos, aprovações, preços, rastreamento e auditoria.',
      en: 'Web, mobile and backend ecosystem for rides, suppliers, drivers, vehicles, approvals, pricing, tracking and auditing.'
    },
    impact: {
      pt: 'Arquitetura empresarial com Oracle e servidores em máquinas virtuais Linux.',
      en: 'Enterprise architecture with Oracle and Linux virtual machines.'
    },
    tags: ['Oracle', 'Linux', 'API', 'Web', 'Mobile', 'Azure DevOps'],
    accent: 'rgba(255,122,51,.20)',
    private: true,
    challenge: {
      pt: 'Centralizar um processo fragmentado com muitos perfis, aprovações e requisitos de rastreabilidade.',
      en: 'Centralize a fragmented process with multiple roles, approvals and traceability requirements.'
    },
    solution: {
      pt: 'Arquitetura modular, modelagem de dados, backlog empresarial, fluxos de aprovação e desenho de auditoria ponta a ponta.',
      en: 'Modular architecture, data modeling, enterprise backlog, approval workflows and end-to-end audit design.'
    },
    learning: {
      pt: 'Governança de projeto, documentação, arquitetura, DevOps e organização de produto em equipe.',
      en: 'Project governance, documentation, architecture, DevOps and team product organization.'
    }
  },
  {
    id: 'powerbi',
    category: ['ai', 'academic'],
    statusKey: 'project.completed',
    year: '2025',
    title: { pt: 'Dashboard Comercial em Power BI', en: 'Commercial Dashboard in Power BI' },
    description: {
      pt: 'Painel de vendas com ETL, modelagem relacional, medidas DAX, filtros, mapas e análise de desempenho por loja, produto e vendedor.',
      en: 'Sales dashboard with ETL, relational modeling, DAX measures, filters, maps and performance analysis by store, product and salesperson.'
    },
    impact: {
      pt: 'Da limpeza dos dados à comunicação de insights de faturamento, metas e tendências.',
      en: 'From data cleaning to communicating revenue, target and trend insights.'
    },
    tags: ['Power BI', 'Power Query', 'DAX', 'ETL', 'Data Viz'],
    accent: 'rgba(255,208,77,.22)',
    github: 'https://github.com/TheoMGtech/dashboard-powerbi',
    challenge: {
      pt: 'Consolidar planilhas de vendas, lojas, produtos e vendedores em uma visão executiva confiável.',
      en: 'Consolidate sales, stores, products and salesperson spreadsheets into a reliable executive view.'
    },
    solution: {
      pt: 'ETL com Power Query, modelo estrela, medidas DAX e visuais interativos com segmentações.',
      en: 'Power Query ETL, star schema, DAX measures and interactive visuals with slicers.'
    },
    learning: {
      pt: 'Qualidade de dados, modelagem analítica e storytelling visual.',
      en: 'Data quality, analytical modeling and visual storytelling.'
    }
  }
];

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
let projectsRendered = false;
const t = (key) => translations[state.lang][key] || key;

function applyLanguage() {
  document.documentElement.lang = state.lang === 'pt' ? 'pt-BR' : 'en';
  $$('[data-i18n]').forEach((el) => {
    const value = translations[state.lang][el.dataset.i18n];
    if (value) el.textContent = value;
  });
  $('#languageToggle').textContent = state.lang === 'pt' ? 'EN' : 'PT';
  document.title =
    state.lang === 'pt'
      ? 'Theo Martins | Software, Dados & IA'
      : 'Theo Martins | Software, Data & AI';
  $('#resumeLink').href = `curriculo.html?lang=${state.lang}`;
  if (projectsRendered) renderProjects();
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  $('#themeIcon').textContent = state.theme === 'dark' ? '☼' : '☾';
}

function renderProjects() {
  projectsRendered = true;
  const grid = $('#projectsGrid');
  const visible = projects.filter(
    (p) => state.filter === 'all' || p.category.includes(state.filter)
  );
  grid.innerHTML = visible
    .map((project) => {
      const actions = [
        `<button class="project-link" data-project="${project.id}">${t('project.case')} ↗</button>`,
        project.github
          ? `<a class="project-link" href="${project.github}" target="_blank" rel="noopener noreferrer">${t('project.github')} ↗</a>`
          : '',
        project.demo
          ? `<a class="project-link" href="${project.demo}" target="_blank" rel="noopener noreferrer">${t('project.demo')} ↗</a>`
          : ''
      ].join('');
      return `
      <article class="project-card ${project.featured ? 'featured' : ''} reveal visible" style="--project-accent:${project.accent}" data-category="${project.category.join(' ')}">
        <div class="project-visual">
          <div class="project-code" aria-hidden="true">
            <span class="code-accent">project</span> = {<br>
            &nbsp;&nbsp;problem: "complex",<br>
            &nbsp;&nbsp;approach: "systems thinking",<br>
            &nbsp;&nbsp;delivery: <span class="code-accent">"working software"</span><br>
            }
          </div>
        </div>
        <div class="project-body">
          <div class="project-meta"><span>${project.year}</span><span class="project-status">${t(project.statusKey)}</span></div>
          <h3>${project.title[state.lang]}</h3>
          <p>${project.description[state.lang]}</p>
          <p class="project-impact">${project.impact[state.lang]}</p>
          <div class="tag-row">${project.tags.map((tag) => `<span>${tag}</span>`).join('')}</div>
          <div class="project-actions">${actions}</div>
        </div>
      </article>`;
    })
    .join('');

  $$('[data-project]').forEach((btn) =>
    btn.addEventListener('click', () => openProject(btn.dataset.project))
  );
}

function initProjectRendering() {
  const section = $('#projetos');

  if (!('IntersectionObserver' in window)) {
    renderProjects();
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        renderProjects();
        observer.disconnect();
      }
    },
    { rootMargin: '420px 0px' }
  );

  observer.observe(section);
}

function openProject(id) {
  const project = projects.find((p) => p.id === id);
  if (!project) return;
  $('#modalContent').innerHTML = `
    <div class="modal-inner">
      <p class="eyebrow">CASE STUDY • ${project.year}</p>
      <h2 id="modalTitle">${project.title[state.lang]}</h2>
      <p>${project.description[state.lang]}</p>
      <div class="tag-row">${project.tags.map((tag) => `<span>${tag}</span>`).join('')}</div>
      <section class="modal-section"><h3>${t('modal.challenge')}</h3><p>${project.challenge[state.lang]}</p></section>
      <section class="modal-section"><h3>${t('modal.solution')}</h3><p>${project.solution[state.lang]}</p></section>
      <section class="modal-section"><h3>${t('modal.impact')}</h3><p>${project.learning[state.lang]}</p><p class="project-impact">${project.impact[state.lang]}</p></section>
      <div class="project-actions">
        ${project.github ? `<a class="button button-secondary" href="${project.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>` : ''}
        ${project.demo ? `<a class="button button-primary" href="${project.demo}" target="_blank" rel="noopener noreferrer">${t('project.demo')} ↗</a>` : ''}
      </div>
    </div>`;
  $('#projectModal').showModal();
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  $('#projectModal').close();
  document.body.style.overflow = '';
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2300);
}

function initReveal() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $$('.reveal').forEach((el) => el.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  $$('.reveal').forEach((el) => observer.observe(el));
}

function initSectionObserver() {
  const sections = $$('main section[id]');
  const navLinks = $$('#mainNav a');
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) =>
            link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`)
          );
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );
  sections.forEach((section) => sectionObserver.observe(section));
}

function scheduleDeferredEnhancements() {
  let initialized = false;
  const events = ['scroll', 'pointerdown', 'keydown', 'touchstart'];

  const initEnhancements = () => {
    if (initialized) return;
    initialized = true;
    events.forEach((eventName) => window.removeEventListener(eventName, initEnhancements));
    initProjectRendering();
    initSectionObserver();
    initReveal();
  };

  events.forEach((eventName) =>
    window.addEventListener(eventName, initEnhancements, { passive: true, once: true })
  );

  if (window.scrollY > 0 || window.location.hash) initEnhancements();
}

function init() {
  applyTheme();
  applyLanguage();
  $('#currentYear').textContent = new Date().getFullYear();
  $$('.hero .reveal').forEach((el) => el.classList.add('visible'));

  $('#languageToggle').addEventListener('click', () => {
    state.lang = state.lang === 'pt' ? 'en' : 'pt';
    localStorage.setItem('portfolio-lang', state.lang);
    applyLanguage();
  });

  $('#themeToggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('portfolio-theme', state.theme);
    applyTheme();
  });

  const menuToggle = $('#menuToggle');
  const nav = $('#mainNav');
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  $$('#mainNav a').forEach((link) =>
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    })
  );

  $$('.filter-button').forEach((button) =>
    button.addEventListener('click', () => {
      $$('.filter-button').forEach((b) => b.classList.remove('active'));
      button.classList.add('active');
      state.filter = button.dataset.filter;
      renderProjects();
    })
  );

  $('#modalClose').addEventListener('click', closeModal);
  $('#projectModal').addEventListener('click', (event) => {
    if (event.target === $('#projectModal')) closeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && $('#projectModal').open) closeModal();
  });

  $('#copyEmail').addEventListener('click', async () => {
    const email = $('#copyEmail').dataset.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const area = document.createElement('textarea');
      area.value = email;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
    showToast(t('toast.copied'));
  });

  const header = $('.site-header');
  const backToTop = $('#backToTop');
  window.addEventListener(
    'scroll',
    () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
      backToTop.classList.toggle('visible', window.scrollY > 700);
    },
    { passive: true }
  );
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  scheduleDeferredEnhancements();
}

document.addEventListener('DOMContentLoaded', init);
