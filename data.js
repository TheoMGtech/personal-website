// Portfolio content in both languages.
// English is the default: the static text in index.html must match `translations.en`
// (run `npm run i18n:sync` after editing this file; `npm run i18n:check` runs in CI).

export const translations = {
  en: {
    'meta.title': 'Theo Correia Martins | Software, Data & Applied Engineering',
    'skip.link': 'Skip to content',
    'nav.about': 'About',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.ai': 'AI',
    'ai.eyebrow': 'ARTIFICIAL INTELLIGENCE',
    'ai.title': 'Using AI, building with it and asking what it does to us.',
    'ai.intro':
      'I started with an introductory course in 2024. Since then I have trained text classifiers, put language models inside real-time products and built the harness that lets a coding agent ship a production system under rules and verification. Open an area to see the concepts in practice, then a case study for architecture, decisions, tests and limits.',
    'ai.pathLabel': 'How my work with AI evolved',
    'ai.path1Title': 'Foundations',
    'ai.path1Text': 'GEDAI introductory course',
    'ai.path2Title': 'Language models in apps',
    'ai.path2Text': 'Chat Gabarito · Cognitive Debt',
    'ai.path3Title': 'Machine learning pipeline',
    'ai.path3Text': 'NeuroAnalytics Swift',
    'ai.path4Title': 'Agents and harnesses',
    'ai.path4Text': 'EmpresTI · Enterprise harness · Frota IA',
    'ai.explore': 'Explore',
    'ai.close': 'Close',
    'ai.conceptsTitle': 'Concepts in practice',
    'ai.casesTitle': 'Case studies',
    'ai.area1Label': 'Main focus',
    'ai.area1Title': 'AI Engineering & Agentic Systems',
    'ai.area1Text':
      'Harnesses that let coding agents work under rules: instructions as context, a specialized subagent, reusable skills, guarded tools and verification before anything is called done.',
    'ai.area1Depth': '2 case studies · 6 concepts · 2 architecture diagrams',
    'ai.harnessTerm': 'Harness engineering',
    'ai.harnessText':
      'The rules, tools and checks that let a model-based system do real work in a controlled way. In EmpresTI, an instruction file, rule files, a command hook and CI decide what the agent may do and how it proves it.',
    'ai.orchestrationTerm': 'Agent orchestration',
    'ai.orchestrationText':
      'Splitting work between specialized agents and merging the results. The coding agent hands verification to a subagent with a fixed input contract (spec, commit, files, check output) and a fixed report format; incomplete hand-offs are refused.',
    'ai.contextTerm': 'Context engineering',
    'ai.contextText':
      'Choosing what the model reads and cutting noise: one instruction source imported by each tool, rules loaded in every session, skills loaded only when their description matches the task, and a verifier that starts from a clean context.',
    'ai.memoryTerm': 'Memory management',
    'ai.memoryText':
      'Keeping what matters between sessions without leaking it between tasks. The repository is the memory: specs, task lists, verification reports and a delivery log record the state, and the verifier treats checkboxes as claims, not proof.',
    'ai.toolsTerm': 'Tool integration',
    'ai.toolsText':
      'Connecting agents to files, databases and pipelines safely: read-only database access through MCP, skills with tested scripts, and GitHub checks inside the hook before a push or merge.',
    'ai.evalTerm': 'Evaluation & verification',
    'ai.evalText':
      'Proving results instead of trusting them. Tests cite acceptance-criterion IDs and a verifier answers READY or NOT READY; in other projects a judge model gates chat answers and a validator model reviews extractions.',
    'ai.caseEmprestiLine': 'Spec-driven development with an agent harness',
    'ai.caseHarnessLine': 'Specialized agents for corporate ERP development',
    'ai.area2Label': 'Inside companies',
    'ai.area2Title': 'Enterprise & Applied AI',
    'ai.area2Text':
      'AI inside business systems: document extraction with a second-model review, integration with company databases, and the same reliability habits I use on ERP systems at work.',
    'ai.area2Depth': '1 case study · confidential work kept private',
    'ai.jbsTerm': 'At JBS',
    'ai.jbsText':
      'I am a Development Analyst on ERP systems for industrial operations, with C#, .NET, SQL Server and T-SQL, and I help build the AI development harness described in the agentic systems area. Internal systems, architecture details, prompts and results are confidential and are not published on this site.',
    'ai.integrationTerm': 'Integration with enterprise data',
    'ai.integrationText':
      'The model chooses from valid values read from SQL Server instead of writing free text, so its output fits the system it feeds.',
    'ai.reliabilityTerm': 'Operational reliability',
    'ai.reliabilityText':
      'Failures return a known shape with lower confidence, models are configuration rather than code, and contract text never goes to the logs.',
    'ai.caseFrotaLine': 'Two-stage contract extraction',
    'ai.area3Label': 'Models in products',
    'ai.area3Title': 'Machine Learning & Intelligent Applications',
    'ai.area3Text':
      'Text classification with honest metrics, language models inside real-time products, and the API and interface that make them usable.',
    'ai.area3Depth': '2 case studies · metrics and diagrams',
    'ai.classificationTerm': 'Supervised text classification',
    'ai.classificationText':
      'TF-IDF features and linear SVMs for sentiment and topic, compared with a logistic-regression baseline on a held-out test set.',
    'ai.weakTerm': 'Weak supervision',
    'ai.weakText':
      'Labels derived from scores and keyword rules when hand labels are scarce, with their agreement with human annotation measured and reported.',
    'ai.judgeTerm': 'Model as a judge',
    'ai.judgeText': 'A second model call that approves or rejects an answer before a user sees it.',
    'ai.multimodalTerm': 'Multimodal input and speech',
    'ai.multimodalText':
      'Text and images sent to the model in one request, and approved answers returned as audio.',
    'ai.caseNeuroLine': 'Review classification and adjusted NPS',
    'ai.caseChatLine': 'An assistant with a judge',
    'ai.area4Label': 'Critical understanding',
    'ai.area4Title': 'Research & Critical Understanding',
    'ai.area4Text':
      'Knowing what AI costs, where models fail and how to read evidence, from my first course to an interactive reading of a study on AI and cognition.',
    'ai.area4Depth': '1 case study · course',
    'ai.limitsTerm': 'Limits of models',
    'ai.limitsText':
      'Every case study here ends with its limitations: weak labels, self-reported confidence, judges from the same model family.',
    'ai.researchTerm': 'Reading research',
    'ai.researchText':
      'Separating what a study measured from what headlines claim: a small sample and an association are not proof of cause.',
    'ai.gedaiTerm': 'Where it started',
    'ai.gedaiText':
      'Introduction to AI by the GEDAI group, March to May 2024 (7 hours): the base before machine learning, language-model apps and agents.',
    'ai.caseCognitiveLine': 'Reading a study interactively',
    'case.label': 'AI CASE STUDY',
    'case.overview': 'Overview',
    'case.problem': 'Problem',
    'case.role': 'My role',
    'case.architecture': 'Architecture',
    'case.decisions': 'Engineering decisions',
    'case.challenges': 'Challenges',
    'case.validation': 'Validation',
    'case.outcomes': 'Outcomes',
    'case.limitations': 'Limitations and status',
    'case.stack': 'Technology stack',
    'case.evidence': 'Evidence',
    'case.repo': 'Repository',
    'case.demo': 'Live demo',
    'case.flowHint': 'Select a component to see what it does.',
    'case.legend': 'Legend',
    'case.evidence.production': 'In production',
    'case.evidence.tested': 'Automated tests',
    'case.evidence.implemented': 'Implemented',
    'case.evidence.prototype': 'Prototype',
    'case.evidence.ongoing': 'In progress',
    'case.evidence.solo': 'Solo project',
    'case.evidence.team': 'Team project',
    'case.evidence.building': 'Being built',
    'case.evidence.confidential': 'Confidential details',
    'case.kind.human': 'Person',
    'case.kind.artifact': 'Document',
    'case.kind.agent': 'Agent',
    'case.kind.tool': 'Tool',
    'case.kind.guard': 'Guardrail',
    'case.kind.check': 'Check',
    'case.kind.model': 'Model',
    'case.kind.input': 'Input',
    'case.kind.output': 'Output',
    'case.kind.data': 'Data',
    'case.kind.service': 'Service',
    'nav.achievements': 'Achievements',
    'nav.education': 'Education',
    'nav.contact': 'Contact',
    'nav.menu': 'Open menu',
    'nav.language': 'Mudar para português',
    'nav.theme': 'Switch theme',
    'hero.availability': 'Development Analyst at JBS · São Paulo, Brazil',
    'hero.eyebrow': 'SOFTWARE & DATA ENGINEERING • AI • APPLIED ENGINEERING',
    'hero.title':
      'I build software for real operations and want to understand the principles underneath it.',
    'hero.lead':
      'I’m Theo Correia Martins. I work full-time on ERP systems for industrial operations at JBS and finish the technical high school program at Germinare Tech in December 2026. Mathematics, physics and kart racing fill the rest of the week.',
    'hero.ctaProjects': 'Explore projects',
    'hero.ctaResume': 'View résumé',
    'hero.location': 'São Paulo, Brazil',
    'hero.role': 'Software • Data • Engineering',
    'hero.card1Label': 'NOW',
    'hero.card1Value': 'Development Analyst @ JBS',
    'hero.card2Label': 'INTERESTS',
    'hero.card2Value': 'Computing × Physics × Math',
    'hero.portraitAlt': 'Portrait of Theo Correia Martins',
    'metrics.gpaValue': '9.21',
    'metrics.gpa': 'GPA at Germinare Tech',
    'metrics.impactValue': '≈ BRL 500k',
    'metrics.impact': 'monthly losses prevented by ERP improvements I contributed to',
    'metrics.obiValue': 'OBI 2026',
    'metrics.obi': 'national finalist in the Brazilian Olympiad in Informatics',
    'metrics.kangarooValue': '3',
    'metrics.kangaroo': 'Kangaroo Mathematics medals (2020, 2024, 2025)',
    'trust.label': 'SCHOOLS, WORK AND COMMUNITIES',
    'about.eyebrow': 'ABOUT ME',
    'about.title': 'Curious about how things work, long before the code.',
    'about.p1':
      'It started with physics, not software. In 2019 my team built PET-bottle rockets and kept changing fins, nose cones and mass distribution until one flew about 31 metres high and 127 metres downrange and won a gold medal. Around the same time I started the Kangaroo Mathematics contest, and I still take part every year.',
    'about.p2':
      'In 2024 I joined Germinare Tech, a technical high school run by Instituto J&F, on a full scholarship earned through a competitive selection. A Python hackathon during the course is where programming stopped being a subject and became a tool. In August 2024 I started as a part-time development intern at JBS.',
    'about.p3':
      'Since February 2026 I have been a full-time Development Analyst, working where a business rule, a database transaction and a physical process on the factory floor have to agree. It taught me that getting code to work is the easy part; getting it to hold up in production is the real job. Next, I want to build AI and data systems that run in the real world, with mathematics and physics as the foundation.',
    'about.principle1': 'Backend & databases',
    'about.principle2': 'Data engineering',
    'about.principle3': 'Applied math & physics',
    'about.principle4': 'Leadership',
    'about.photoAlt': 'Germinare Tech students in front of the JBS headquarters',
    'about.photoCaption':
      'Germinare Tech students at JBS. I was one of the students selected for the JBS opportunity in the United States covered by Metrópoles, and I chose to keep building my career in another area of JBS in Brazil.',
    'about.photoSource': 'Read the Metrópoles article (in Portuguese)',
    'experience.eyebrow': 'PROFESSIONAL EXPERIENCE',
    'experience.title': 'From part-time intern to full-time analyst.',
    'experience.intro':
      'More than two years inside a large industrial company, on systems that move production, inventory and costs.',
    'common.present': 'present',
    'experience.analystDate': 'Feb 2026 — present',
    'experience.analystRole': 'Development Analyst · full-time',
    'experience.analystText':
      'Enterprise ERP solutions for industrial operations. My main project is the Machine Factory ERP: production, inventory movements, orders, shipping, cost accounting and the integration between those processes.',
    'experience.analystBullet1':
      'Contributed to ERP improvements and automation initiatives associated with approximately BRL 500,000 in monthly loss prevention, as part of the team.',
    'experience.analystBullet2':
      'C#, .NET, SQL Server, T-SQL and stored procedures, with attention to transaction control, validations and data consistency.',
    'experience.analystBullet3':
      'Investigating issues in business logic, inventory discrepancies and integrations, and taking part in solution design, code reviews, testing and deployment with Git and Azure DevOps.',
    'experience.internDate': 'Aug 2024 — Jan 2026',
    'experience.internRole': 'Software Development Intern · part-time',
    'experience.internText':
      'Part-time internship alongside Germinare Tech classes, in the same ERP context, learning C#, .NET and SQL Server on systems that run industrial operations.',
    'experience.internBullet1':
      'Selected among Germinare Tech students for a JBS opportunity in the United States. I chose to continue my path in another area of JBS in Brazil.',
    'experience.previousDate': 'Earlier',
    'experience.pizzeriaRole': 'Kitchen Assistant',
    'experience.pizzeriaText':
      'My first job: a busy kitchen, food prep, organization and stock. It taught me pace and teamwork long before any code review.',
    'tools.eyebrow': 'TOOLS',
    'tools.title': 'The stack I use to turn ideas into working software.',
    'tools.pause': 'Pause animation',
    'tools.play': 'Play animation',
    'projects.eyebrow': 'FEATURED PROJECTS',
    'projects.title': 'Software, data and engineering applied to real problems.',
    'projects.intro':
      'Some projects are public; corporate work is shown as case studies, without proprietary code or internal data.',
    'projects.filterAll': 'All',
    'projects.filterEnterprise': 'Enterprise',
    'projects.filterEngineering': 'Engineering',
    'projects.filterAI': 'Data & AI',
    'projects.filterProduct': 'Product',
    'projects.filterAcademic': 'Academic',
    'projects.githubCta': 'View all repositories on GitHub',
    'skills.eyebrow': 'SKILLS',
    'skills.title': 'What I use at work and in my own projects.',
    'skills.backendTitle': 'Backend & Architecture',
    'skills.backendText':
      'APIs, business rules, integrations, authentication, asynchronous processing and service design.',
    'skills.dataTitle': 'Data & Artificial Intelligence',
    'skills.dataText':
      'Modeling, ETL, analytics, machine learning, automation and applications built on generative models.',
    'skills.databaseTitle': 'Databases',
    'skills.databaseText':
      'Relational modeling, stored procedures, triggers, transactions, change data capture and data consistency.',
    'skills.frontendTitle': 'Frontend & Experience',
    'skills.frontendText':
      'Responsive interfaces that make complex systems usable for the people who depend on them.',
    'skills.devopsTitle': 'DevOps & Delivery',
    'skills.devopsText':
      'Version control, continuous integration, deployment, Linux environments and work tracking.',
    'skills.peopleTitle': 'Leadership & Collaboration',
    'skills.peopleText':
      'Coordinating teams, prioritizing, presenting projects and supporting colleagues technically.',
    'achievements.eyebrow': 'ACADEMIC ACHIEVEMENTS',
    'achievements.title': 'Olympiads and competitions, year after year.',
    'achievements.intro':
      'Mathematics, informatics, robotics and physics. The results matter, but so does the continuity: most of these are competitions I came back to.',
    'achievements.carousel': 'Academic achievements',
    'achievements.obiTitle': 'Brazilian Olympiad in Informatics (OBI)',
    'achievements.obi2026':
      'National finalist · Programming, level 2 · 204/500 in the national phase, 5 points below the 209 bronze cutoff.',
    'achievements.obi2025': 'Took part · Programming.',
    'achievements.obi2024':
      'Programming, level 1 · 422nd of 2,261 participants (about the top 18.7%).',
    'achievements.kangarooTitle': 'Kangaroo Mathematics',
    'achievements.kangaroo2026': 'Took part · result not yet released.',
    'achievements.kangaroo2025': 'Bronze medal.',
    'achievements.kangaroo2024': 'Bronze medal.',
    'achievements.kangaroo2020': 'Gold medal.',
    'achievements.obrTitle': 'Brazilian Robotics Olympiad (OBR)',
    'achievements.obr2025': 'National bronze medal · theoretical modality, level 5.',
    'achievements.omuTitle': 'Unicamp Mathematics Olympiad (OMU)',
    'achievements.omu2026': 'Finalist.',
    'achievements.rocketTitle': 'Brazilian Rocket Exhibition (MOBFOG)',
    'achievements.rocket2019':
      'Team gold medal · about 31 m of altitude and 127 m of range after successive prototypes (fins, stability, mass distribution).',
    'achievements.etapaTitle': 'ETAPA National Comparative Exam (ENAC 1)',
    'achievements.etapa2023':
      'Honra ao Mérito (honor of merit) for performance, awarded by Colégio Desafio.',
    'achievements.prev': 'Previous',
    'achievements.next': 'Next',
    'education.eyebrow': 'EDUCATION',
    'education.title': 'Two schools, one habit: doing the work well.',
    'education.school': 'Instituto J&F — Germinare Tech',
    'education.course': 'Technical High School in Systems Development and Data Analysis',
    'education.date': 'Feb 2024 — Dec 2026',
    'education.description':
      'Full scholarship earned through a competitive selection. Programming, data, AI and business projects alongside the regular high school curriculum, with the capstone built for a real Seara challenge.',
    'education.gpa': 'GPA 9.21/10',
    'education.location': 'São Paulo, Brazil',
    'education.languagesLabel': 'Languages',
    'education.languagesTitle': 'Portuguese · English · French',
    'education.languagesText':
      'Portuguese (native), English (professional working proficiency) and French (elementary).',
    'education.desafioSchool': 'Colégio Desafio',
    'education.desafioCourse': 'Middle school (Ensino Fundamental II)',
    'education.desafioDate': '2020 — 2023',
    'education.desafioDescription':
      'Average grade 9.73/10. Best student in my class in the second term of 2023, and an honor of merit for the ETAPA national comparative exam the same year.',
    'leadership.eyebrow': 'LEADERSHIP & COMMUNITIES',
    'leadership.title': 'Leading outside the job description.',
    'leadership.lalaRole': 'LALíder · since June 2026',
    'leadership.lalaText':
      'Selected through a competitive application and interview process to join the Latin American Leadership Academy community: leadership development, cultural exchange and social impact, working in English with young people from across Latin America.',
    'leadership.committeeRole': 'Graduation committee',
    'leadership.committeeText':
      'Financial planning, fundraising, sales, organization and decisions for my class graduation. When the sales process needed a tool, I built one: the Germinatura platform.',
    'leadership.hestiaRole': 'Co-founder · Héstia',
    'leadership.hestiaText':
      'Co-founded a student housing startup, coordinating product, development and data teams until we reached our first 69 users and decided to stop.',
    'human.eyebrow': 'BEYOND ENGINEERING',
    'human.title': 'Speed, rockets and numbers.',
    'human.intro':
      'The things I do outside work end up teaching the same lesson: measure, adjust, try again.',
    'human.kartTitle': 'Kart racing at KWR',
    'human.kartText':
      'I race in the Kart Winner Race championship in Cotia, paid for with my own salary. A kart is a small physics lab: grip, braking points, weight transfer. Every session ends with lap times to analyze and a line to improve.',
    'human.kartAlt': 'Karts racing side by side through a corner at KWR',
    'human.rocketTitle': 'Rockets and physics',
    'human.rocketText':
      'The 2019 rocket project was my first real engineering loop: build, launch, measure, fail, change one variable, launch again.',
    'human.mathTitle': 'Mathematics',
    'human.mathText':
      'Kangaroo since elementary school, the Unicamp Mathematics Olympiad final in 2026. Math is the part of engineering I want to understand best.',
    'gallery.eyebrow': 'GALLERY',
    'gallery.title': 'People, projects and events behind the timeline.',
    'gallery.intro':
      'Technology fairs, talks and days at the track. Use the arrows, swipe or the keyboard to browse.',
    'gallery.carousel': 'Photo gallery',
    'gallery.alt1': 'Germinare Tech students watching a talk',
    'gallery.caption1':
      'Talk on careers in technology at Germinare Tech, with Adriano Toro, Carlos Eduardo Gomes and Joacir Bavaresco.',
    'gallery.alt2': 'The Kronos team at the Germinare Tech technology fair',
    'gallery.caption2': 'The Kronos team at the Germinare Tech technology fair.',
    'gallery.alt3': 'The Héstia team at the Germinare Tech technology fair',
    'gallery.caption3': 'The Héstia team at the Germinare Tech technology fair.',
    'gallery.alt4': 'Germinare Tech students in front of the JBS headquarters',
    'gallery.caption4': 'Germinare Tech students at the JBS headquarters.',
    'gallery.alt5': 'Two karts racing at the KWR track',
    'gallery.caption5': 'Racing at KWR, Cotia.',
    'gallery.prev': 'Previous photo',
    'gallery.next': 'Next photo',
    'contact.eyebrow': 'CONTACT',
    'contact.title': 'Let’s talk about software, data or engineering.',
    'contact.text':
      'E-mail is the fastest way to reach me. I’m happy to talk about any project on this page, collaborations or opportunities.',
    'contact.emailCta': 'Send e-mail',
    'contact.copyCta': 'Copy e-mail',
    'footer.tagline': 'Software, data and applied engineering.',
    'footer.rights': 'All rights reserved.',
    'footer.backTop': 'Back to top ↑',
    'footer.backTopLabel': 'Back to top',
    'toast.copied': 'E-mail copied to clipboard.',
    'modal.challenge': 'Challenge',
    'modal.solution': 'Solution',
    'modal.impact': 'Impact and learning',
    'modal.close': 'Close',
    'modal.caseStudy': 'CASE STUDY',
    'project.case': 'View case study',
    'project.github': 'GitHub',
    'project.demo': 'Live demo',
    'project.private': 'Private project',
    'project.ongoing': 'In progress',
    'project.completed': 'Completed',
    'project.presented': 'Presented at ExpoTech 2026',
    'project.discontinued': 'Discontinued',
    'project.research': 'Research',
    'social.linkedin': 'LinkedIn profile of Theo Correia Martins (opens in a new tab)',
    'social.github': 'GitHub profile of Theo Correia Martins (opens in a new tab)',
    'social.instagram': 'Instagram profile of Theo Correia Martins (opens in a new tab)',
    'social.email': 'Send an e-mail to Theo Correia Martins',
    'meta.description':
      'Theo Correia Martins, Development Analyst at JBS and Germinare Tech student in São Paulo. Software and data engineering, ERP systems, AI and applied engineering projects.',
    'a11y.home': 'Theo Correia Martins, back to the top',
    'a11y.mainNav': 'Main navigation',
    'a11y.menuSocials': 'Social profiles',
    'a11y.socials': 'Professional profiles',
    'a11y.heroVisual': 'Portrait and focus areas',
    'a11y.metrics': 'Highlights',
    'a11y.trust': 'Schools, companies and communities',
    'a11y.tools': 'Tools and technologies',
    'a11y.filters': 'Filter projects',
    'carousel.goTo': 'Go to item',
    'leadership.intro':
      'Responsibility that does not come with a job title: a leadership community, a class graduation and a startup.'
  },
  pt: {
    'meta.title': 'Theo Correia Martins | Software, Dados e Engenharia Aplicada',
    'skip.link': 'Pular para o conteúdo',
    'nav.about': 'Sobre',
    'nav.experience': 'Experiência',
    'nav.projects': 'Projetos',
    'nav.skills': 'Competências',
    'nav.ai': 'IA',
    'ai.eyebrow': 'INTELIGÊNCIA ARTIFICIAL',
    'ai.title': 'Usar IA, construir com ela e perguntar o que ela faz com a gente.',
    'ai.intro':
      'Comecei com um curso introdutório em 2024. Desde então treinei classificadores de texto, coloquei modelos de linguagem dentro de produtos em tempo real e construí o harness que permite a um agente de código entregar um sistema em produção com regras e verificação. Abra uma área para ver os conceitos na prática e depois um estudo de caso para ver arquitetura, decisões, testes e limites.',
    'ai.pathLabel': 'Como meu trabalho com IA evoluiu',
    'ai.path1Title': 'Fundamentos',
    'ai.path1Text': 'Curso introdutório do GEDAI',
    'ai.path2Title': 'Modelos de linguagem em aplicações',
    'ai.path2Text': 'Chat Gabarito · Dívida Cognitiva',
    'ai.path3Title': 'Pipeline de machine learning',
    'ai.path3Text': 'NeuroAnalytics Swift',
    'ai.path4Title': 'Agentes e harnesses',
    'ai.path4Text': 'EmpresTI · Harness corporativo · Frota IA',
    'ai.explore': 'Explorar',
    'ai.close': 'Fechar',
    'ai.conceptsTitle': 'Conceitos na prática',
    'ai.casesTitle': 'Estudos de caso',
    'ai.area1Label': 'Foco principal',
    'ai.area1Title': 'Engenharia de IA e Sistemas de Agentes',
    'ai.area1Text':
      'Harnesses que fazem agentes de código trabalharem com regras: instruções como contexto, um subagente especializado, skills reutilizáveis, ferramentas protegidas e verificação antes de qualquer coisa ser dada como pronta.',
    'ai.area1Depth': '2 estudos de caso · 6 conceitos · 2 diagramas de arquitetura',
    'ai.harnessTerm': 'Harness engineering',
    'ai.harnessText':
      'As regras, ferramentas e verificações que permitem a um sistema baseado em modelos fazer trabalho real de forma controlada. No EmpresTI, um arquivo de instruções, arquivos de regras, um hook de comandos e o CI definem o que o agente pode fazer e como ele prova o resultado.',
    'ai.orchestrationTerm': 'Orquestração de agentes',
    'ai.orchestrationText':
      'Dividir o trabalho entre agentes especializados e consolidar os resultados. O agente de código entrega a verificação a um subagente com um contrato de entrada fixo (spec, commit, arquivos, saída dos checks) e um formato de relatório fixo; delegações incompletas são recusadas.',
    'ai.contextTerm': 'Engenharia de contexto',
    'ai.contextText':
      'Escolher o que o modelo lê e cortar ruído: uma fonte de instruções importada por cada ferramenta, regras carregadas em toda sessão, skills carregadas só quando a descrição combina com a tarefa e um verificador que começa com contexto limpo.',
    'ai.memoryTerm': 'Gerenciamento de memória',
    'ai.memoryText':
      'Guardar o que importa entre sessões sem vazar entre tarefas. O repositório é a memória: specs, listas de tarefas, relatórios de verificação e um registro de entrega guardam o estado, e o verificador trata checkboxes como alegações, não como prova.',
    'ai.toolsTerm': 'Integração de ferramentas',
    'ai.toolsText':
      'Conectar agentes a arquivos, bancos e pipelines com segurança: acesso ao banco só de leitura via MCP, skills com scripts testados e consultas ao GitHub dentro do hook antes de um push ou merge.',
    'ai.evalTerm': 'Avaliação e verificação',
    'ai.evalText':
      'Provar resultados em vez de confiar neles. Os testes citam os IDs dos critérios de aceitação e um verificador responde PRONTA ou NÃO PRONTA; em outros projetos, um modelo juiz filtra respostas de chat e um modelo validador revisa extrações.',
    'ai.caseEmprestiLine': 'Desenvolvimento guiado por specs com um harness de agentes',
    'ai.caseHarnessLine': 'Agentes especializados para o desenvolvimento de um ERP corporativo',
    'ai.area2Label': 'Dentro das empresas',
    'ai.area2Title': 'IA Corporativa e Aplicada',
    'ai.area2Text':
      'IA dentro de sistemas de negócio: extração de documentos com revisão por um segundo modelo, integração com bancos da empresa e os mesmos hábitos de confiabilidade que uso nos sistemas ERP no trabalho.',
    'ai.area2Depth': '1 estudo de caso · trabalho confidencial preservado',
    'ai.jbsTerm': 'Na JBS',
    'ai.jbsText':
      'Sou Analista de Desenvolvimento em sistemas ERP para operações industriais, com C#, .NET, SQL Server e T-SQL, e ajudo a construir o harness de desenvolvimento com IA descrito na área de sistemas de agentes. Sistemas internos, detalhes de arquitetura, prompts e resultados são confidenciais e não são publicados neste site.',
    'ai.integrationTerm': 'Integração com dados corporativos',
    'ai.integrationText':
      'O modelo escolhe entre valores válidos lidos do SQL Server em vez de escrever texto livre, então a saída encaixa no sistema que ela alimenta.',
    'ai.reliabilityTerm': 'Confiabilidade operacional',
    'ai.reliabilityText':
      'Falhas devolvem um formato conhecido com confiança menor, modelos são configuração e não código, e o texto dos contratos nunca vai para os logs.',
    'ai.caseFrotaLine': 'Extração de contratos em duas etapas',
    'ai.area3Label': 'Modelos em produtos',
    'ai.area3Title': 'Machine Learning e Aplicações Inteligentes',
    'ai.area3Text':
      'Classificação de texto com métricas honestas, modelos de linguagem dentro de produtos em tempo real e a API e a interface que os tornam usáveis.',
    'ai.area3Depth': '2 estudos de caso · métricas e diagramas',
    'ai.classificationTerm': 'Classificação supervisionada de texto',
    'ai.classificationText':
      'Features TF-IDF e SVMs lineares para sentimento e tema, comparados a um baseline de regressão logística em um conjunto de teste separado.',
    'ai.weakTerm': 'Supervisão fraca',
    'ai.weakText':
      'Rótulos derivados de notas e de regras de palavras-chave quando faltam rótulos manuais, com a concordância com a anotação humana medida e informada.',
    'ai.judgeTerm': 'Modelo como juiz',
    'ai.judgeText':
      'Uma segunda chamada de modelo que aprova ou reprova uma resposta antes de o usuário vê-la.',
    'ai.multimodalTerm': 'Entrada multimodal e fala',
    'ai.multimodalText':
      'Texto e imagens enviados ao modelo em uma requisição e respostas aprovadas devolvidas em áudio.',
    'ai.caseNeuroLine': 'Classificação de avaliações e NPS ajustado',
    'ai.caseChatLine': 'Um assistente com juiz',
    'ai.area4Label': 'Entendimento crítico',
    'ai.area4Title': 'Pesquisa e Entendimento Crítico',
    'ai.area4Text':
      'Saber quanto a IA custa, onde os modelos falham e como ler evidências, do meu primeiro curso a uma leitura interativa de um estudo sobre IA e cognição.',
    'ai.area4Depth': '1 estudo de caso · curso',
    'ai.limitsTerm': 'Limites dos modelos',
    'ai.limitsText':
      'Todo estudo de caso aqui termina com as limitações: rótulos fracos, confiança informada pelo próprio modelo, juízes da mesma família de modelos.',
    'ai.researchTerm': 'Leitura de pesquisa',
    'ai.researchText':
      'Separar o que um estudo mediu do que as manchetes dizem: amostra pequena e associação não são prova de causa.',
    'ai.gedaiTerm': 'Onde começou',
    'ai.gedaiText':
      'Introdução à IA pelo grupo GEDAI, de março a maio de 2024 (7 horas): a base antes de machine learning, aplicações com modelos de linguagem e agentes.',
    'ai.caseCognitiveLine': 'Ler um estudo de forma interativa',
    'case.label': 'ESTUDO DE CASO DE IA',
    'case.overview': 'Visão geral',
    'case.problem': 'Problema',
    'case.role': 'Minha participação',
    'case.architecture': 'Arquitetura',
    'case.decisions': 'Decisões de engenharia',
    'case.challenges': 'Desafios',
    'case.validation': 'Validação',
    'case.outcomes': 'Resultados',
    'case.limitations': 'Limitações e estado atual',
    'case.stack': 'Tecnologias',
    'case.evidence': 'Evidências',
    'case.repo': 'Repositório',
    'case.demo': 'Demonstração',
    'case.flowHint': 'Selecione um componente para ver o que ele faz.',
    'case.legend': 'Legenda',
    'case.evidence.production': 'Em produção',
    'case.evidence.tested': 'Testes automatizados',
    'case.evidence.implemented': 'Implementado',
    'case.evidence.prototype': 'Protótipo',
    'case.evidence.ongoing': 'Em andamento',
    'case.evidence.solo': 'Projeto individual',
    'case.evidence.team': 'Projeto em equipe',
    'case.evidence.building': 'Em construção',
    'case.evidence.confidential': 'Detalhes confidenciais',
    'case.kind.human': 'Pessoa',
    'case.kind.artifact': 'Documento',
    'case.kind.agent': 'Agente',
    'case.kind.tool': 'Ferramenta',
    'case.kind.guard': 'Proteção',
    'case.kind.check': 'Verificação',
    'case.kind.model': 'Modelo',
    'case.kind.input': 'Entrada',
    'case.kind.output': 'Saída',
    'case.kind.data': 'Dados',
    'case.kind.service': 'Serviço',
    'nav.achievements': 'Conquistas',
    'nav.education': 'Formação',
    'nav.contact': 'Contato',
    'nav.menu': 'Abrir menu',
    'nav.language': 'Switch to English',
    'nav.theme': 'Alternar tema',
    'hero.availability': 'Analista de Desenvolvimento na JBS · São Paulo',
    'hero.eyebrow': 'ENGENHARIA DE SOFTWARE E DADOS • IA • ENGENHARIA APLICADA',
    'hero.title':
      'Construo software para operações reais e quero entender os princípios por trás dele.',
    'hero.lead':
      'Sou Theo Correia Martins. Trabalho em tempo integral com sistemas ERP para operações industriais na JBS e concluo o ensino médio técnico na Germinare Tech em dezembro de 2026. Matemática, física e kart ocupam o resto da semana.',
    'hero.ctaProjects': 'Explorar projetos',
    'hero.ctaResume': 'Ver currículo',
    'hero.location': 'São Paulo, Brasil',
    'hero.role': 'Software • Dados • Engenharia',
    'hero.card1Label': 'AGORA',
    'hero.card1Value': 'Analista de Desenvolvimento @ JBS',
    'hero.card2Label': 'INTERESSES',
    'hero.card2Value': 'Computação × Física × Matemática',
    'hero.portraitAlt': 'Retrato de Theo Correia Martins',
    'metrics.gpaValue': '9,21',
    'metrics.gpa': 'média na Germinare Tech',
    'metrics.impactValue': '≈ R$ 500 mil',
    'metrics.impact': 'em perdas mensais evitadas por melhorias no ERP para as quais contribuí',
    'metrics.obiValue': 'OBI 2026',
    'metrics.obi': 'finalista nacional da Olimpíada Brasileira de Informática',
    'metrics.kangarooValue': '3',
    'metrics.kangaroo': 'medalhas no Canguru de Matemática (2020, 2024, 2025)',
    'trust.label': 'ESCOLAS, TRABALHO E COMUNIDADES',
    'about.eyebrow': 'SOBRE MIM',
    'about.title': 'Curioso sobre como as coisas funcionam, muito antes do código.',
    'about.p1':
      'Começou pela física, não pelo software. Em 2019 minha equipe construiu foguetes de garrafa PET e foi mudando aletas, coifa e distribuição de massa até um deles subir cerca de 31 metros, alcançar 127 metros de distância e ganhar medalha de ouro. Na mesma época comecei a participar do Canguru de Matemática, e participo até hoje.',
    'about.p2':
      'Em 2024 entrei na Germinare Tech, escola técnica do Instituto J&F, com bolsa integral conquistada em um processo seletivo concorrido. Foi num hackathon de Python durante o curso que programação deixou de ser matéria e virou ferramenta. Em agosto de 2024 comecei como estagiário de desenvolvimento, em meio período, na JBS.',
    'about.p3':
      'Desde fevereiro de 2026 sou Analista de Desenvolvimento em tempo integral, trabalhando onde uma regra de negócio, uma transação no banco e um processo físico na fábrica precisam concordar. Aprendi que fazer o código funcionar é a parte fácil; fazer ele aguentar a produção é o trabalho de verdade. O próximo passo é construir sistemas de IA e dados que funcionem no mundo real, com matemática e física como base.',
    'about.principle1': 'Backend e bancos de dados',
    'about.principle2': 'Engenharia de dados',
    'about.principle3': 'Matemática e física aplicadas',
    'about.principle4': 'Liderança',
    'about.photoAlt': 'Alunos da Germinare Tech em frente à sede da JBS',
    'about.photoCaption':
      'Alunos da Germinare Tech na JBS. Fui um dos alunos selecionados para a oportunidade da JBS nos Estados Unidos noticiada pelo Metrópoles e escolhi seguir minha trajetória em outra área da JBS no Brasil.',
    'about.photoSource': 'Ver reportagem no Metrópoles',
    'experience.eyebrow': 'EXPERIÊNCIA PROFISSIONAL',
    'experience.title': 'De estagiário em meio período a analista em tempo integral.',
    'experience.intro':
      'Mais de dois anos dentro de uma grande empresa industrial, em sistemas que movimentam produção, estoque e custos.',
    'common.present': 'presente',
    'experience.analystDate': 'fev. 2026 — presente',
    'experience.analystRole': 'Analista de Desenvolvimento · tempo integral',
    'experience.analystText':
      'Soluções ERP corporativas para operações industriais. Meu principal projeto é o ERP Fábrica de Máquinas: produção, movimentações de estoque, pedidos, embarques, contabilização de custos e a integração entre esses processos.',
    'experience.analystBullet1':
      'Contribuí para melhorias e automações em sistemas ERP associadas à prevenção de aproximadamente R$ 500 mil em perdas mensais, como parte da equipe.',
    'experience.analystBullet2':
      'C#, .NET, SQL Server, T-SQL e stored procedures, com atenção a controle transacional, validações e consistência de dados.',
    'experience.analystBullet3':
      'Investigação de problemas de regra de negócio, divergências de estoque e integrações, e participação em desenho de soluções, code review, testes e deploy com Git e Azure DevOps.',
    'experience.internDate': 'ago. 2024 — jan. 2026',
    'experience.internRole': 'Estagiário de Desenvolvimento · meio período',
    'experience.internText':
      'Estágio em meio período junto com as aulas da Germinare Tech, no mesmo contexto de ERP, aprendendo C#, .NET e SQL Server em sistemas que sustentam operações industriais.',
    'experience.internBullet1':
      'Selecionado entre alunos da Germinare Tech para uma oportunidade da JBS nos Estados Unidos. Escolhi continuar minha trajetória em outra área da JBS no Brasil.',
    'experience.previousDate': 'Antes',
    'experience.pizzeriaRole': 'Auxiliar de Cozinha',
    'experience.pizzeriaText':
      'Meu primeiro emprego: cozinha movimentada, preparo, organização e estoque. Aprendi ritmo e trabalho em equipe muito antes de qualquer code review.',
    'tools.eyebrow': 'FERRAMENTAS',
    'tools.title': 'Stack que uso para tirar ideias do papel.',
    'tools.pause': 'Pausar animação',
    'tools.play': 'Retomar animação',
    'projects.eyebrow': 'PROJETOS EM DESTAQUE',
    'projects.title': 'Software, dados e engenharia aplicados a problemas reais.',
    'projects.intro':
      'Alguns projetos são públicos; o trabalho corporativo aparece como estudo de caso, sem código proprietário nem dados internos.',
    'projects.filterAll': 'Todos',
    'projects.filterEnterprise': 'Corporativo',
    'projects.filterEngineering': 'Engenharia',
    'projects.filterAI': 'Dados & IA',
    'projects.filterProduct': 'Produto',
    'projects.filterAcademic': 'Acadêmico',
    'projects.githubCta': 'Ver todos os repositórios no GitHub',
    'skills.eyebrow': 'COMPETÊNCIAS',
    'skills.title': 'O que uso no trabalho e nos meus projetos.',
    'skills.backendTitle': 'Backend & Arquitetura',
    'skills.backendText':
      'APIs, regras de negócio, integrações, autenticação, processamento assíncrono e desenho de serviços.',
    'skills.dataTitle': 'Dados & Inteligência Artificial',
    'skills.dataText':
      'Modelagem, ETL, análise, machine learning, automação e aplicações com modelos generativos.',
    'skills.databaseTitle': 'Bancos de Dados',
    'skills.databaseText':
      'Modelagem relacional, stored procedures, triggers, transações, change data capture e consistência de dados.',
    'skills.frontendTitle': 'Frontend & Experiência',
    'skills.frontendText':
      'Interfaces responsivas que tornam sistemas complexos utilizáveis para quem depende deles.',
    'skills.devopsTitle': 'DevOps & Entrega',
    'skills.devopsText':
      'Versionamento, integração contínua, deploy, ambientes Linux e organização do trabalho.',
    'skills.peopleTitle': 'Liderança & Colaboração',
    'skills.peopleText':
      'Coordenação de equipes, priorização, apresentação de projetos e apoio técnico aos colegas.',
    'achievements.eyebrow': 'CONQUISTAS ACADÊMICAS',
    'achievements.title': 'Olimpíadas e competições, ano após ano.',
    'achievements.intro':
      'Matemática, informática, robótica e física. Os resultados importam, mas a continuidade também: voltei à maioria dessas competições.',
    'achievements.carousel': 'Conquistas acadêmicas',
    'achievements.obiTitle': 'Olimpíada Brasileira de Informática (OBI)',
    'achievements.obi2026':
      'Finalista nacional · Programação, nível 2 · 204/500 na fase nacional, 5 pontos abaixo da nota de corte do bronze (209).',
    'achievements.obi2025': 'Participação · Programação.',
    'achievements.obi2024':
      'Programação, nível 1 · 422º lugar entre 2.261 participantes (cerca dos 18,7% melhores).',
    'achievements.kangarooTitle': 'Canguru de Matemática',
    'achievements.kangaroo2026': 'Participação · resultado ainda não divulgado.',
    'achievements.kangaroo2025': 'Medalha de bronze.',
    'achievements.kangaroo2024': 'Medalha de bronze.',
    'achievements.kangaroo2020': 'Medalha de ouro.',
    'achievements.obrTitle': 'Olimpíada Brasileira de Robótica (OBR)',
    'achievements.obr2025': 'Medalha de bronze nacional · modalidade teórica, nível 5.',
    'achievements.omuTitle': 'Olimpíada de Matemática da Unicamp (OMU)',
    'achievements.omu2026': 'Finalista.',
    'achievements.rocketTitle': 'Mostra Brasileira de Foguetes (MOBFOG)',
    'achievements.rocket2019':
      'Medalha de ouro da equipe · cerca de 31 m de altura e 127 m de alcance após sucessivos protótipos (aletas, estabilidade, distribuição de massa).',
    'achievements.etapaTitle': 'Exame Nacional Comparativo ETAPA (ENAC 1)',
    'achievements.etapa2023': 'Honra ao Mérito pelo desempenho, concedida pelo Colégio Desafio.',
    'achievements.prev': 'Anterior',
    'achievements.next': 'Próximo',
    'education.eyebrow': 'FORMAÇÃO',
    'education.title': 'Duas escolas, um hábito: fazer o trabalho bem feito.',
    'education.school': 'Instituto J&F — Germinare Tech',
    'education.course': 'Ensino Médio Técnico em Desenvolvimento de Sistemas e Análise de Dados',
    'education.date': 'fev. 2024 — dez. 2026',
    'education.description':
      'Bolsa integral conquistada em processo seletivo concorrido. Programação, dados, IA e projetos empresariais junto com o ensino médio regular, com o TCC desenvolvido para um desafio real da Seara.',
    'education.gpa': 'Média 9,21/10',
    'education.location': 'São Paulo, Brasil',
    'education.languagesLabel': 'Idiomas',
    'education.languagesTitle': 'Português · Inglês · Francês',
    'education.languagesText': 'Português (nativo), inglês (profissional) e francês (básico).',
    'education.desafioSchool': 'Colégio Desafio',
    'education.desafioCourse': 'Ensino Fundamental II',
    'education.desafioDate': '2020 — 2023',
    'education.desafioDescription':
      'Média 9,73/10. Melhor aluno da sala no segundo bimestre de 2023 e Honra ao Mérito no Exame Nacional Comparativo ETAPA no mesmo ano.',
    'leadership.eyebrow': 'LIDERANÇA & COMUNIDADES',
    'leadership.title': 'Liderança fora da descrição de cargo.',
    'leadership.lalaRole': 'LALíder · desde junho de 2026',
    'leadership.lalaText':
      'Selecionado por um processo competitivo de inscrição e entrevista para a comunidade da Latin American Leadership Academy: desenvolvimento de liderança, intercâmbio cultural e impacto social, em inglês, com jovens de toda a América Latina.',
    'leadership.committeeRole': 'Comissão de formatura',
    'leadership.committeeText':
      'Planejamento financeiro, arrecadação, vendas, organização e decisões para a formatura da turma. Quando o processo de vendas precisou de uma ferramenta, construí uma: a plataforma Germinatura.',
    'leadership.hestiaRole': 'Cofundador · Héstia',
    'leadership.hestiaText':
      'Cofundei uma startup de moradia estudantil, coordenando produto, desenvolvimento e dados até chegarmos aos primeiros 69 usuários e decidirmos encerrar.',
    'human.eyebrow': 'ALÉM DA ENGENHARIA',
    'human.title': 'Velocidade, foguetes e números.',
    'human.intro':
      'O que faço fora do trabalho acaba ensinando a mesma lição: medir, ajustar, tentar de novo.',
    'human.kartTitle': 'Kart na KWR',
    'human.kartText':
      'Corro no campeonato Kart Winner Race, em Cotia, pago com o meu próprio salário. Um kart é um pequeno laboratório de física: aderência, pontos de frenagem, transferência de peso. Cada sessão termina com tempos de volta para analisar e um traçado para melhorar.',
    'human.kartAlt': 'Karts disputando uma curva lado a lado na KWR',
    'human.rocketTitle': 'Foguetes e física',
    'human.rocketText':
      'O projeto de foguetes de 2019 foi meu primeiro ciclo real de engenharia: construir, lançar, medir, errar, mudar uma variável e lançar de novo.',
    'human.mathTitle': 'Matemática',
    'human.mathText':
      'Canguru desde o fundamental, final da Olimpíada de Matemática da Unicamp em 2026. Matemática é a parte da engenharia que mais quero entender.',
    'gallery.eyebrow': 'GALERIA',
    'gallery.title': 'Pessoas, projetos e eventos por trás da trajetória.',
    'gallery.intro':
      'Feiras de tecnologia, palestras e dias de pista. Use as setas, deslize ou o teclado para navegar.',
    'gallery.carousel': 'Galeria de fotos',
    'gallery.alt1': 'Alunos da Germinare Tech assistindo a uma palestra',
    'gallery.caption1':
      'Palestra sobre carreiras em tecnologia na Germinare Tech, com Adriano Toro, Carlos Eduardo Gomes e Joacir Bavaresco.',
    'gallery.alt2': 'Equipe do Kronos na feira de tecnologia da Germinare Tech',
    'gallery.caption2': 'Equipe do Kronos na feira de tecnologia da Germinare Tech.',
    'gallery.alt3': 'Equipe do Héstia na feira de tecnologia da Germinare Tech',
    'gallery.caption3': 'Equipe do Héstia na feira de tecnologia da Germinare Tech.',
    'gallery.alt4': 'Alunos da Germinare Tech em frente à sede da JBS',
    'gallery.caption4': 'Alunos da Germinare Tech na sede da JBS.',
    'gallery.alt5': 'Dois karts disputando posição na pista da KWR',
    'gallery.caption5': 'Corrida na KWR, em Cotia.',
    'gallery.prev': 'Foto anterior',
    'gallery.next': 'Próxima foto',
    'contact.eyebrow': 'CONTATO',
    'contact.title': 'Vamos conversar sobre software, dados ou engenharia.',
    'contact.text':
      'E-mail é o jeito mais rápido de falar comigo. Gosto de conversar sobre qualquer projeto desta página, colaborações ou oportunidades.',
    'contact.emailCta': 'Enviar e-mail',
    'contact.copyCta': 'Copiar e-mail',
    'footer.tagline': 'Software, dados e engenharia aplicada.',
    'footer.rights': 'Todos os direitos reservados.',
    'footer.backTop': 'Voltar ao topo ↑',
    'footer.backTopLabel': 'Voltar ao topo',
    'toast.copied': 'E-mail copiado para a área de transferência.',
    'modal.challenge': 'Desafio',
    'modal.solution': 'Solução',
    'modal.impact': 'Impacto e aprendizado',
    'modal.close': 'Fechar',
    'modal.caseStudy': 'ESTUDO DE CASO',
    'project.case': 'Ver estudo de caso',
    'project.github': 'GitHub',
    'project.demo': 'Demo',
    'project.private': 'Projeto privado',
    'project.ongoing': 'Em andamento',
    'project.completed': 'Concluído',
    'project.presented': 'Apresentado na ExpoTech 2026',
    'project.discontinued': 'Descontinuado',
    'project.research': 'Pesquisa',
    'social.linkedin': 'Perfil de Theo Correia Martins no LinkedIn (abre em nova aba)',
    'social.github': 'Perfil de Theo Correia Martins no GitHub (abre em nova aba)',
    'social.instagram': 'Perfil de Theo Correia Martins no Instagram (abre em nova aba)',
    'social.email': 'Enviar e-mail para Theo Correia Martins',
    'meta.description':
      'Theo Correia Martins, Analista de Desenvolvimento na JBS e aluno da Germinare Tech em São Paulo. Engenharia de software e dados, sistemas ERP, IA e projetos de engenharia aplicada.',
    'a11y.home': 'Theo Correia Martins, voltar ao início',
    'a11y.mainNav': 'Navegação principal',
    'a11y.menuSocials': 'Redes sociais',
    'a11y.socials': 'Perfis profissionais',
    'a11y.heroVisual': 'Retrato e áreas de atuação',
    'a11y.metrics': 'Destaques',
    'a11y.trust': 'Escolas, empresas e comunidades',
    'a11y.tools': 'Ferramentas e tecnologias',
    'a11y.filters': 'Filtrar projetos',
    'carousel.goTo': 'Ir para o item',
    'leadership.intro':
      'Responsabilidades que não vêm com cargo: uma comunidade de liderança, uma formatura e uma startup.'
  }
};

// Each project shows either a real photo or a small "spec sheet" with verifiable facts.
// `visual.bars` draws a comparison chart (used for simulation results).
export const projects = [
  {
    id: 'machine-factory-erp',
    featured: true,
    category: ['enterprise'],
    statusKey: 'project.ongoing',
    year: '2024 — 2026',
    title: { en: 'Machine Factory ERP · JBS', pt: 'ERP Fábrica de Máquinas · JBS' },
    description: {
      en: 'ERP flows for an industrial machine factory: production, inventory movements, orders, shipping, cost accounting and the integration between those processes.',
      pt: 'Fluxos de ERP para uma fábrica de máquinas industrial: produção, movimentações de estoque, pedidos, embarques, contabilização de custos e a integração entre esses processos.'
    },
    impact: {
      en: 'Contributed to ERP improvements and automation initiatives associated with approximately BRL 500,000 in monthly loss prevention, as part of the team.',
      pt: 'Contribuí para melhorias e automações em sistemas ERP associadas à prevenção de aproximadamente R$ 500 mil em perdas mensais, como parte da equipe.'
    },
    tags: ['C#', '.NET', 'SQL Server', 'T-SQL', 'Stored procedures', 'ERP'],
    accent: 'rgba(255,122,51,.25)',
    private: true,
    visual: {
      spec: [
        ['stack', 'C# · .NET · SQL Server'],
        ['domain', 'production → cost accounting'],
        ['impact', '≈ BRL 500k / month (team)']
      ]
    },
    challenge: {
      en: 'An industrial operation mixes production, stock, orders, shipping and accounting rules. A small inconsistency in one step becomes a financial loss or rework in the next.',
      pt: 'Uma operação industrial mistura regras de produção, estoque, pedidos, embarque e contabilização. Uma pequena inconsistência em uma etapa vira perda financeira ou retrabalho na seguinte.'
    },
    solution: {
      en: 'Validations, stored procedures, screens and integrations in C#, .NET and T-SQL, with transaction control so that every movement stays consistent across processes.',
      pt: 'Validações, stored procedures, telas e integrações em C#, .NET e T-SQL, com controle transacional para que cada movimentação fique consistente entre os processos.'
    },
    learning: {
      en: 'Reading legacy systems, talking to the people who use them every day, and taking responsibility for software that runs real operations. No proprietary code or internal data is shown here.',
      pt: 'Ler sistemas legados, conversar com quem usa o sistema todos os dias e assumir responsabilidade por software que sustenta operações reais. Nenhum código proprietário ou dado interno é mostrado aqui.'
    }
  },
  {
    id: 'kronos',
    category: ['academic'],
    statusKey: 'project.completed',
    year: '2025',
    title: {
      en: 'Kronos · Workforce Management System',
      pt: 'Kronos · Sistema de Gestão de Equipes'
    },
    description: {
      en: 'Task and team management system focused on operational efficiency: prioritization, automatic reassignment by skill and real-time synchronization.',
      pt: 'Sistema de gestão de tarefas e equipes com foco em eficiência operacional: priorização, realocação automática por competência e sincronização em tempo real.'
    },
    impact: {
      en: 'My part: backend, database and data infrastructure.',
      pt: 'Minha parte: backend, banco de dados e infraestrutura de dados.'
    },
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'REST', 'CDC'],
    accent: 'rgba(91,184,255,.25)',
    github: '',
    visual: {
      image: 'assets/photo-team.jpg',
      alt: {
        en: 'The Kronos team at the technology fair',
        pt: 'Equipe do Kronos na feira de tecnologia'
      }
    },
    challenge: {
      en: 'Organize tasks, absences and priorities across a team, and keep a legacy database and the new one in sync without losing consistency.',
      pt: 'Organizar tarefas, ausências e prioridades de uma equipe e manter um banco legado e o novo sincronizados sem perder consistência.'
    },
    solution: {
      en: 'Data modeling and architecture, business rules in stored procedures and triggers, a FastAPI REST API, Redis for notifications and automations, and a change data capture routine between the two databases.',
      pt: 'Arquitetura e modelagem de dados, regras de negócio em stored procedures e triggers, API REST em FastAPI, Redis para notificações e automações e uma rotina de change data capture entre os dois bancos.'
    },
    learning: {
      en: 'Backend engineering, database architecture and systems integration in one project, built with a team and presented at the Germinare Tech fair.',
      pt: 'Backend, arquitetura de banco de dados e integração de sistemas num só projeto, feito em equipe e apresentado na feira da Germinare Tech.'
    }
  },
  {
    id: 'fleet',
    category: ['enterprise', 'engineering', 'academic'],
    statusKey: 'project.presented',
    year: '2026',
    title: {
      en: 'Contracted Fleet Management (GFC) · Capstone',
      pt: 'Gestão de Frota Contratada (GFC) · TCC'
    },
    description: {
      en: 'Capstone built for a real Seara challenge, inside the JBS technology environment: web portal, mobile app, backend and APIs for requests, approvals, suppliers, drivers, vehicles and permissions.',
      pt: 'TCC desenvolvido para um desafio real da Seara, no ambiente tecnológico da JBS: portal web, aplicativo, backend e APIs para solicitações, aprovações, fornecedores, motoristas, veículos e permissões.'
    },
    impact: {
      en: 'Started on Oracle and migrated to SQL Server when the requirement changed in the final stage. My focus: architecture, infrastructure, DevOps, integrations and real-time components.',
      pt: 'Começou em Oracle e migrou para SQL Server quando o requisito mudou na etapa final. Meu foco: arquitetura, infraestrutura, DevOps, integrações e componentes em tempo real.'
    },
    tags: ['Architecture', 'SQL Server', 'Oracle', 'Web', 'Mobile', 'DevOps', 'Real-time'],
    accent: 'rgba(255,122,51,.20)',
    private: true,
    visual: {
      image: 'assets/project-fleet.jpg',
      alt: {
        en: 'Illustration of a driver at the wheel, used as the project cover',
        pt: 'Ilustração de um motorista ao volante, usada como capa do projeto'
      },
      spec: [
        ['client', 'Seara · JBS group'],
        ['database', 'Oracle → SQL Server'],
        ['shown at', 'ExpoTech 2026']
      ]
    },
    challenge: {
      en: 'Contracted fleet trips involved many roles, approvals and suppliers, with traceability requirements. Late in the project, the database platform requirement changed.',
      pt: 'As corridas de frota contratada envolviam muitos perfis, aprovações e fornecedores, com exigência de rastreabilidade. Na reta final, o requisito de banco de dados mudou.'
    },
    solution: {
      en: 'A modular architecture with web, mobile and API layers, access control and permissions, integrations and real-time communication, plus the migration from Oracle to SQL Server without restarting the project. Work was organized in Azure DevOps.',
      pt: 'Arquitetura modular com camadas web, mobile e API, controle de acesso e permissões, integrações e comunicação em tempo real, além da migração de Oracle para SQL Server sem recomeçar o projeto. O trabalho foi organizado no Azure DevOps.'
    },
    learning: {
      en: 'Architectural adaptation when requirements change, infrastructure and DevOps for a team, and how to present a technical solution to a real business. The project was presented at ExpoTech 2026; it is not described here as running in production.',
      pt: 'Adaptação arquitetural quando o requisito muda, infraestrutura e DevOps para uma equipe e como apresentar uma solução técnica para um negócio real. O projeto foi apresentado na ExpoTech 2026; não é descrito aqui como em produção.'
    }
  },
  {
    id: 'yby',
    category: ['engineering'],
    statusKey: 'project.research',
    year: '2026',
    title: {
      en: 'YBY · Sustainable Thermal Engineering',
      pt: 'YBY · Engenharia Térmica Sustentável'
    },
    description: {
      en: 'Research and applied engineering project for a modular, sustainable bio-insulating panel: physics, thermodynamics, materials science, thermal simulation and IoT monitoring.',
      pt: 'Projeto de pesquisa e engenharia aplicada para um painel bioisolante modular e sustentável: física, termodinâmica, ciência dos materiais, simulação térmica e monitoramento IoT.'
    },
    impact: {
      en: 'In a comparative simulation, after six hours the inner wall surface reached 25.77 °C with YBY versus 35.81 °C for a conventional wall: 10.04 °C lower. These are simulation results, not yet validated in a real classroom.',
      pt: 'Em uma simulação comparativa, após seis horas a superfície interna da parede ficou em 25,77 °C com o YBY contra 35,81 °C na parede convencional: 10,04 °C a menos. São resultados de simulação, ainda não validados em uma sala de aula real.'
    },
    tags: ['Thermodynamics', 'Materials', 'SimScale', 'IoT', 'Sustainability'],
    accent: 'rgba(87,212,155,.22)',
    visual: {
      image: 'assets/project-yby.jpg',
      alt: {
        en: 'Technical drawing of the modular bio-insulating panel and its layers',
        pt: 'Desenho técnico do painel bioisolante modular e suas camadas'
      },
      bars: {
        unit: '°C',
        label: {
          en: 'Inner wall surface after 6 h (simulated)',
          pt: 'Superfície interna após 6 h (simulação)'
        },
        items: [
          { label: { en: 'Conventional', pt: 'Convencional' }, value: 35.81 },
          { label: { en: 'With YBY', pt: 'Com YBY' }, value: 25.77 }
        ]
      }
    },
    challenge: {
      en: 'Classrooms in hot climates get uncomfortable fast. The question was whether a sustainable, modular panel could lower the inner surface temperature of a wall in a measurable way.',
      pt: 'Salas de aula em climas quentes ficam desconfortáveis rápido. A pergunta era se um painel modular e sustentável conseguiria reduzir de forma mensurável a temperatura da superfície interna de uma parede.'
    },
    solution: {
      en: 'Panel concept combining reflective surfaces, air gaps, recycled PET and protective layers; technical drawings, material selection and a comparative thermal simulation in SimScale against a conventional wall, with IoT monitoring planned for real measurements. Part of my participation in the Climate Change Challenge 2026.',
      pt: 'Conceito de painel que combina superfícies refletivas, câmaras de ar, PET reciclado e camadas de proteção; desenhos técnicos, seleção de materiais e simulação térmica comparativa no SimScale contra uma parede convencional, com monitoramento IoT planejado para medições reais. Parte da minha participação no Climate Change Challenge 2026.'
    },
    learning: {
      en: 'Applying thermodynamics and materials science outside a textbook, and being precise about the difference between a simulation and an experimental validation.',
      pt: 'Aplicar termodinâmica e ciência dos materiais fora do livro e ser preciso sobre a diferença entre simulação e validação experimental.'
    }
  },
  {
    id: 'hestia',
    category: ['product'],
    statusKey: 'project.discontinued',
    year: '2024',
    title: {
      en: 'Héstia · Student Housing Platform',
      pt: 'Héstia · Plataforma de Moradia Estudantil'
    },
    description: {
      en: 'Platform to connect university students with affordable housing and compatible roommates.',
      pt: 'Plataforma para conectar universitários a moradias acessíveis e colegas de quarto compatíveis.'
    },
    impact: {
      en: 'Co-founder. Reached its first 69 users before we decided to discontinue it.',
      pt: 'Cofundador. Chegou aos primeiros 69 usuários antes de decidirmos descontinuá-lo.'
    },
    tags: ['Product', 'Entrepreneurship', 'Full Stack', 'Data', 'Social impact'],
    accent: 'rgba(255,190,92,.22)',
    private: true,
    visual: {
      image: 'assets/photo-project.jpg',
      alt: {
        en: 'The Héstia team at the technology fair',
        pt: 'Equipe do Héstia na feira de tecnologia'
      }
    },
    challenge: {
      en: 'The cost and difficulty of finding housing near a university keep students away from education.',
      pt: 'O custo e a dificuldade de encontrar moradia perto da universidade afastam estudantes da educação.'
    },
    solution: {
      en: 'Product strategy, technical planning and coordination between the development and data teams, up to a working platform with compatibility-based matching.',
      pt: 'Estratégia de produto, planejamento técnico e coordenação entre as equipes de desenvolvimento e dados, até uma plataforma funcional com recomendação por compatibilidade.'
    },
    learning: {
      en: 'Entrepreneurship and social impact are tested by users, not by slides. 69 people signed up; that was not enough to continue, and saying so openly is part of the lesson.',
      pt: 'Empreendedorismo e impacto social são testados por usuários, não por slides. 69 pessoas se cadastraram; não foi suficiente para continuar, e dizer isso abertamente faz parte da lição.'
    }
  },
  {
    id: 'germinatura',
    category: ['product'],
    statusKey: 'project.completed',
    year: '2026',
    title: {
      en: 'Germinatura · Sales & Payment Platform',
      pt: 'Germinatura · Plataforma de Vendas e Pagamentos'
    },
    description: {
      en: 'Web system built to run sales and fundraising for my class graduation committee: product catalog, sales management, inventory tracking, payment flows with PicPay and operational control.',
      pt: 'Sistema web criado para as vendas e a arrecadação da comissão de formatura da minha turma: catálogo de produtos, gestão de vendas, controle de estoque, fluxos de pagamento com PicPay e controle operacional.'
    },
    impact: {
      en: 'Software engineering applied to a real commercial operation, from backend and database to infrastructure, deployment and automations.',
      pt: 'Engenharia de software aplicada a uma operação comercial real, do backend e banco de dados à infraestrutura, deploy e automações.'
    },
    tags: ['Web', 'Backend', 'Database', 'PicPay', 'Deploy'],
    accent: 'rgba(147,112,255,.22)',
    private: true,
    visual: {
      image: 'assets/project-germinatura.png',
      fit: 'contain',
      alt: { en: 'Germinatura logo', pt: 'Logo do Germinatura' },
      spec: [
        ['for', 'graduation committee'],
        ['payments', 'PicPay integration'],
        ['scope', 'catalog → sales → payment']
      ]
    },
    challenge: {
      en: 'The graduation committee needed to sell products and collect payments from many people without losing track of orders and money.',
      pt: 'A comissão de formatura precisava vender produtos e receber pagamentos de muitas pessoas sem perder o controle de pedidos e dinheiro.'
    },
    solution: {
      en: 'A web platform with catalog, sales management, PicPay payment flows and operational control, plus the backend, database, infrastructure and deployment behind it.',
      pt: 'Uma plataforma web com catálogo, gestão de vendas, fluxos de pagamento com PicPay e controle operacional, além do backend, banco de dados, infraestrutura e deploy por trás dela.'
    },
    learning: {
      en: 'Building for people you know, with real money involved, changes how carefully you handle every edge case.',
      pt: 'Construir para pessoas que você conhece, com dinheiro real envolvido, muda o cuidado com cada caso de borda.'
    }
  },
  {
    id: 'empresti',
    category: ['ai', 'product', 'academic'],
    statusKey: 'project.completed',
    year: '2026',
    title: { en: 'EmpresTI · Equipment loans', pt: 'EmpresTI · Empréstimo de equipamentos' },
    description: {
      en: 'System that replaces a spreadsheet for lending IT equipment, with loan rules enforced on the server, an Operations panel and an audit trail, built by a coding agent inside a harness I designed.',
      pt: 'Sistema que substitui uma planilha no empréstimo de equipamentos de TI, com regras aplicadas no servidor, painel de Operações e auditoria, construído por um agente de código dentro de um harness que eu desenhei.'
    },
    impact: {
      en: 'Version 1 in production, 9 specs checked by an independent verifier subagent and tests from unit level to production acceptance runs.',
      pt: 'Versão 1 em produção, 9 specs conferidas por um subagente verificador independente e testes do nível unitário às rodadas de aceite em produção.'
    },
    tags: ['Next.js', 'tRPC', 'Prisma', 'Supabase', 'AI agents'],
    accent: 'rgba(255,157,0,.2)',
    github: 'https://github.com/TheoMGtech/empresTI',
    demo: 'https://empresti-self.vercel.app/',
    visual: {
      spec: [
        ['process', 'spec → plan → tasks'],
        ['verifier', 'clean-context subagent'],
        ['status', 'v1 in production']
      ]
    },
    challenge: {
      en: 'Nobody knew which equipment was available, items went missing and returns depended on someone updating a spreadsheet.',
      pt: 'Ninguém sabia quais equipamentos estavam disponíveis, itens sumiam e a devolução dependia de alguém atualizar uma planilha.'
    },
    solution: {
      en: 'Next.js monolith with tRPC, Prisma and PostgreSQL, tenant and role derived from the session, database access denied by default and a spec-driven process run by an AI agent under rules, hooks and verification.',
      pt: 'Monólito Next.js com tRPC, Prisma e PostgreSQL, tenant e papel derivados da sessão, acesso direto ao banco negado por padrão e um processo guiado por specs executado por um agente de IA com regras, hooks e verificação.'
    },
    learning: {
      en: 'A coding agent is only as reliable as the harness around it: written authority, small tasks and verification that does not trust the implementer.',
      pt: 'Um agente de código só é tão confiável quanto o harness em volta dele: autoridade por escrito, tarefas pequenas e uma verificação que não confia em quem implementou.'
    }
  },
  {
    id: 'chat-gabarito',
    category: ['ai', 'product'],
    statusKey: 'project.completed',
    year: '2025',
    title: { en: 'Chat Gabarito · AI Assistant', pt: 'Chat Gabarito · Assistente com IA' },
    description: {
      en: 'Real-time chat with a Gemini assistant, audio responses and a second model that evaluates the quality of each generated answer.',
      pt: 'Chat em tempo real com assistente Gemini, respostas em áudio e um segundo modelo que avalia a qualidade de cada resposta gerada.'
    },
    impact: {
      en: 'WebSockets, AI integration, text-to-speech and the deployment of a messenger-style experience.',
      pt: 'WebSockets, integração de IA, Text-to-Speech e deploy de uma experiência inspirada em mensageiros.'
    },
    tags: ['Flask', 'Socket.IO', 'LangChain', 'Gemini', 'TTS'],
    accent: 'rgba(147,112,255,.24)',
    github: 'https://github.com/TheoMGtech/chat-gabarito',
    demo: 'https://chat-gabarito.onrender.com/',
    visual: {
      spec: [
        ['transport', 'WebSockets'],
        ['models', 'assistant + judge'],
        ['output', 'text + audio']
      ]
    },
    challenge: {
      en: 'Create a fluid conversation between user, human agent and AI, with evaluated answers and audio support.',
      pt: 'Criar uma conversa fluida entre usuário, atendente e IA, com respostas avaliadas e opção de áudio.'
    },
    solution: {
      en: 'Flask-SocketIO architecture, Gemini integration through LangChain, audio generation and evaluation by a judge model.',
      pt: 'Arquitetura Flask-SocketIO, integração com Gemini via LangChain, geração de áudio e avaliação por um modelo juiz.'
    },
    learning: {
      en: 'Real-time communication, model orchestration and AI interaction design.',
      pt: 'Comunicação em tempo real, orquestração de modelos e design de interações com IA.'
    }
  },
  {
    id: 'brain-chatgpt',
    category: ['ai', 'academic'],
    statusKey: 'project.completed',
    year: '2025',
    title: { en: 'The Cognitive Debt of AI', pt: 'A Dívida Cognitiva da IA' },
    description: {
      en: 'Interactive single-page app that turns a research paper on AI use and cognition into a visual, searchable and accessible experience.',
      pt: 'SPA interativa que transforma um artigo científico sobre uso de IA e cognição em uma experiência visual, pesquisável e acessível.'
    },
    impact: {
      en: 'Chart.js visualizations, content search, Gemini-powered analysis and text-to-speech.',
      pt: 'Visualizações com Chart.js, pesquisa no conteúdo, análise com Gemini e leitor de texto.'
    },
    tags: ['JavaScript', 'Tailwind', 'Chart.js', 'Gemini', 'Accessibility'],
    accent: 'rgba(91,184,255,.26)',
    github: 'https://github.com/TheoMGtech/Your-Brain-on-ChatGPT',
    demo: 'https://your-brain-on-chat-gpt.vercel.app/',
    visual: {
      spec: [
        ['source', 'research paper'],
        ['format', 'interactive SPA'],
        ['extras', 'search · charts · audio']
      ]
    },
    challenge: {
      en: 'Dense research papers discourage readers and make complex evidence hard to explore.',
      pt: 'Artigos científicos densos afastam leitores e dificultam a exploração de evidências complexas.'
    },
    solution: {
      en: 'Section-based narrative, interactive charts, search, audio features and generated debate questions.',
      pt: 'Narrativa por seções, gráficos interativos, pesquisa, recursos de áudio e geração de perguntas para debate.'
    },
    learning: {
      en: 'Science communication, accessibility and turning linear content into an interactive product.',
      pt: 'Comunicação científica, acessibilidade e transformação de conteúdo linear em produto interativo.'
    }
  },
  {
    id: 'neuroanalytics',
    category: ['ai', 'product'],
    statusKey: 'project.ongoing',
    year: '2026',
    title: { en: 'NeuroAnalytics Swift', pt: 'NeuroAnalytics Swift' },
    description: {
      en: 'Application that classifies store, product and customer-service reviews by sentiment and topic with machine learning, and recalculates NPS from what customers actually wrote.',
      pt: 'Aplicação que classifica avaliações de lojas, produtos e atendimento por sentimento e por tema com machine learning e recalcula o NPS a partir do que os clientes escreveram.'
    },
    impact: {
      en: 'Containerized full-stack system with a React frontend, a FastAPI API and a PostgreSQL database.',
      pt: 'Sistema full-stack containerizado, com frontend React, API FastAPI e banco PostgreSQL.'
    },
    tags: ['scikit-learn', 'NLP', 'FastAPI', 'React', 'Docker'],
    accent: 'rgba(87,212,155,.22)',
    github: 'https://github.com/TheoMGtech/neuroanalytics-swift',
    visual: {
      spec: [
        ['models', 'TF-IDF · LinearSVC'],
        ['tasks', 'sentiment · category'],
        ['stack', 'React · FastAPI · Docker']
      ]
    },
    challenge: {
      en: 'Turn thousands of text reviews into useful signals for decisions about quality, service and products.',
      pt: 'Transformar milhares de avaliações em texto em sinais úteis para decisões sobre qualidade, atendimento e produtos.'
    },
    solution: {
      en: 'Two text classifiers (sentiment and topic) trained with weak labels, an inference API that adjusts NPS when the comment contradicts the score, and dashboards to explore the results.',
      pt: 'Dois classificadores de texto (sentimento e tema) treinados com rótulos fracos, uma API de inferência que ajusta o NPS quando o comentário contradiz a nota e dashboards para explorar os resultados.'
    },
    learning: {
      en: 'Bringing data science, software engineering, product and DevOps together.',
      pt: 'Integração entre ciência de dados, engenharia de software, produto e DevOps.'
    }
  },
  {
    id: 'powerbi',
    category: ['ai', 'academic'],
    statusKey: 'project.completed',
    year: '2025',
    title: { en: 'Sales Dashboard in Power BI', pt: 'Dashboard Comercial em Power BI' },
    description: {
      en: 'Sales dashboard with ETL, relational modeling, DAX measures, filters, maps and performance analysis by store, product and salesperson.',
      pt: 'Painel de vendas com ETL, modelagem relacional, medidas DAX, filtros, mapas e análise de desempenho por loja, produto e vendedor.'
    },
    impact: {
      en: 'From data cleaning to communicating revenue, target and trend insights.',
      pt: 'Da limpeza dos dados à comunicação de insights de faturamento, metas e tendências.'
    },
    tags: ['Power BI', 'Power Query', 'DAX', 'ETL', 'Data Viz'],
    accent: 'rgba(255,208,77,.22)',
    github: 'https://github.com/TheoMGtech/dashboard-powerbi',
    visual: {
      spec: [
        ['model', 'star schema'],
        ['measures', 'DAX'],
        ['etl', 'Power Query']
      ]
    },
    challenge: {
      en: 'Consolidate sales, store, product and salesperson spreadsheets into one reliable executive view.',
      pt: 'Consolidar planilhas de vendas, lojas, produtos e vendedores em uma visão executiva confiável.'
    },
    solution: {
      en: 'Power Query ETL, a star schema, DAX measures and interactive visuals with slicers.',
      pt: 'ETL com Power Query, modelo estrela, medidas DAX e visuais interativos com segmentações.'
    },
    learning: {
      en: 'Data quality, analytical modeling and visual storytelling.',
      pt: 'Qualidade de dados, modelagem analítica e storytelling visual.'
    }
  }
];
