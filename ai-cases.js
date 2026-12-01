// Technical case studies for the AI section, in both languages.
// Loaded on demand when a visitor opens a case study. Every claim here is backed by the
// public repository linked in the case; confidential or unverified details stay out.
//
// Shape of a case:
//   id, area, year, title, summary         basic card and modal header
//   evidence                               keys of `case.evidence.*` in data.js translations
//   stack                                  technology tags
//   links                                  { repo?, demo?, demoNote?, note? } public URLs only
//   diagram                                { label, steps: [[node, ...], ...] } parallel nodes share a step;
//                                          a step can also be group(en, pt, [node, ...]) to frame and name it
//   sections                               ordered list of { key, en: [...], pt: [...] }
//                                          a string starting with "• " becomes a list item

const node = (kind, en, pt, textEn, textPt) => ({
  kind,
  title: { en, pt },
  text: { en: textEn, pt: textPt }
});

const group = (en, pt, nodes) => ({ group: { en, pt }, nodes });

export const aiCases = [
  {
    id: 'empresti',
    area: 'agentic',
    year: '2026',
    title: {
      en: 'EmpresTI · An agent harness for spec-driven development',
      pt: 'EmpresTI · Um harness de agentes para desenvolvimento guiado por specs'
    },
    summary: {
      en: 'An IT equipment-loan system in production, built by a coding agent working inside a harness I designed: written specs, binding rules, a command-blocking hook, reusable skills and an independent verifier subagent that has to approve every feature against its acceptance criteria.',
      pt: 'Um sistema de empréstimo de equipamentos de TI em produção, construído por um agente de código trabalhando dentro de um harness que eu desenhei: specs escritas, regras vinculantes, um hook que bloqueia comandos, skills reutilizáveis e um subagente verificador independente que precisa aprovar cada funcionalidade contra os critérios de aceitação.'
    },
    evidence: ['production', 'tested', 'solo'],
    stack: [
      'AGENTS.md',
      'Subagent',
      'Hooks',
      'Skills',
      'MCP',
      'Next.js',
      'TypeScript',
      'tRPC',
      'Prisma',
      'PostgreSQL',
      'Vitest',
      'Playwright',
      'GitHub Actions'
    ],
    links: {
      repo: 'https://github.com/TheoMGtech/empresTI',
      demo: 'https://empresti-self.vercel.app/',
      demoNote: {
        en: 'The live app requires sign-in; demo credentials are shared privately.',
        pt: 'A aplicação publicada exige login; as credenciais de demonstração são enviadas em particular.'
      }
    },
    diagram: {
      label: {
        en: 'How a feature moves from idea to production',
        pt: 'Como uma funcionalidade vai da ideia à produção'
      },
      steps: [
        [
          node(
            'human',
            'Owner (me)',
            'Responsável (eu)',
            'Approves each spec, then the plan and tasks, and is the only one allowed to merge into main. Decisions marked as pending stay with me.',
            'Aprova cada spec, depois o plano e as tarefas, e é o único que pode fazer merge na main. Decisões marcadas como pendentes ficam comigo.'
          )
        ],
        [
          node(
            'artifact',
            'Spec → Plan → Tasks',
            'Spec → Plano → Tarefas',
            'One folder per feature. Each acceptance criterion has an ID (CA-…) that tests must cite, so spec, test and code can be traced with a search.',
            'Uma pasta por funcionalidade. Cada critério de aceitação tem um ID (CA-…) que os testes precisam citar, então spec, teste e código são rastreáveis com uma busca.'
          )
        ],
        [
          node(
            'agent',
            'Coding agent',
            'Agente de código',
            'Reads AGENTS.md, the single source of instructions, plus four rule files loaded in every session. Executes one approved task per commit and stops.',
            'Lê o AGENTS.md, fonte única de instruções, mais quatro arquivos de regras carregados em toda sessão. Executa uma tarefa aprovada por commit e para.'
          )
        ],
        [
          node(
            'tool',
            'Skills',
            'Skills',
            'Loaded on demand by their description. Two project skills (equipment photo pipeline with its own tests, foundation validation) and two vendor database skills pinned by hash.',
            'Carregadas sob demanda pela descrição. Duas skills do projeto (pipeline de fotos dos equipamentos, com testes próprios, e validação da fundação) e duas skills de banco de terceiros fixadas por hash.'
          ),
          node(
            'guard',
            'Pre-tool hook',
            'Hook antes da ferramenta',
            'Parses every shell command before it runs. Blocks merges into main, pushes to protected branches, production migrations and secret files; when it cannot parse a sensitive command, it blocks.',
            'Analisa cada comando de shell antes de rodar. Bloqueia merge na main, push em branches protegidas, migrations de produção e arquivos de segredo; quando não consegue analisar um comando sensível, bloqueia.'
          ),
          node(
            'tool',
            'Read-only DB access',
            'Banco só leitura',
            'A database MCP server configured in read-only mode lets the agent inspect schema and data without being able to write.',
            'Um servidor MCP de banco configurado como somente leitura deixa o agente inspecionar schema e dados sem conseguir escrever.'
          )
        ],
        [
          node(
            'check',
            'Checks and CI',
            'Checks e CI',
            'Lint, typecheck, unit and integration tests (including real PostgreSQL in disposable containers), Playwright, production build and a secret scan on every pull request.',
            'Lint, typecheck, testes unitários e de integração (inclusive PostgreSQL real em containers descartáveis), Playwright, build de produção e varredura de segredos em todo pull request.'
          )
        ],
        [
          node(
            'agent',
            'Verifier subagent',
            'Subagente verificador',
            'Starts with a clean context and only Read, Grep and Glob. Needs the spec path, the commit SHA, the files and the check outputs; maps every criterion to test and code and returns READY or NOT READY.',
            'Começa com contexto limpo e só tem Read, Grep e Glob. Precisa do caminho da spec, do SHA do commit, dos arquivos e da saída dos checks; liga cada critério a teste e código e devolve PRONTA ou NÃO PRONTA.'
          )
        ],
        [
          node(
            'output',
            'Pull request → production',
            'Pull request → produção',
            'Small pull requests go into develop after green CI. Release to main, and from there to production, is done by the owner.',
            'Pull requests pequenos entram na develop depois do CI verde. A release para a main, e dali para produção, é feita pelo responsável.'
          )
        ]
      ]
    },
    sections: [
      {
        key: 'overview',
        en: [
          'EmpresTI replaces a shared spreadsheet used to lend notebooks, monitors, cables and cameras. Employees see a catalog with the real status of each item and request a loan; Operations sees who has what, registers returns and manages equipment. Loan rules are enforced on the server.',
          'The product is the visible part. The interesting part is how it was built: the code was written with an AI coding agent working inside a harness that defines what it may do, what context it reads and how “done” has to be proven.'
        ],
        pt: [
          'O EmpresTI substitui uma planilha compartilhada usada para emprestar notebooks, monitores, cabos e câmeras. O colaborador vê um catálogo com a situação real de cada item e pede um empréstimo; Operações vê quem está com o quê, registra devoluções e cadastra equipamentos. As regras de empréstimo são aplicadas no servidor.',
          'O produto é a parte visível. A parte interessante é como ele foi construído: o código foi escrito com um agente de IA trabalhando dentro de um harness que define o que ele pode fazer, que contexto ele lê e como o “pronto” precisa ser provado.'
        ]
      },
      {
        key: 'problem',
        en: [
          'Product: nobody knew what was available, items went missing and returns were only recorded if someone remembered to update a row.',
          'Engineering: a coding agent is fast, but left alone it invents business rules, touches things it should not and declares work finished without proof. The harness exists to keep speed and remove those failure modes.'
        ],
        pt: [
          'Produto: ninguém sabia o que estava disponível, itens sumiam e a devolução só era registrada se alguém lembrasse de atualizar a linha.',
          'Engenharia: um agente de código é rápido, mas sozinho ele inventa regras de negócio, mexe no que não deveria e declara trabalho concluído sem prova. O harness existe para manter a velocidade e tirar esses modos de falha.'
        ]
      },
      {
        key: 'role',
        en: [
          'I am the sole maintainer. I designed the process, the agent instructions, the rules, the hook, the skills and the verifier; approved every spec, plan and release; configured CI/CD, database, hosting and the protected migration workflow; and validated the system in production.'
        ],
        pt: [
          'Sou o único responsável. Desenhei o processo, as instruções do agente, as regras, o hook, as skills e o verificador; aprovei cada spec, plano e release; configurei CI/CD, banco, hospedagem e o workflow protegido de migrations; e validei o sistema em produção.'
        ]
      },
      {
        key: 'architecture',
        en: [
          'The application is a Next.js monolith: the browser only talks to a tRPC route handler, which derives user, role and tenant from the session cookie, never from the client. Routers call services that use Prisma; the database denies direct access by default and every mutation writes an audit record.'
        ],
        pt: [
          'A aplicação é um monólito Next.js: o navegador só fala com um route handler tRPC, que deriva usuário, papel e tenant do cookie de sessão, nunca do cliente. Os routers chamam services que usam Prisma; o banco nega acesso direto por padrão e toda mutação grava auditoria.'
        ]
      },
      {
        key: 'decisions',
        en: [
          '• One source of instructions. AGENTS.md holds the rules; the tool-specific file only imports it plus four rule files, so different agent tools read the same context.',
          '• Authority written down. The agent cannot write architecture decision records, invent business rules or decide anything marked as pending, and “go ahead” authorizes one task, not a whole plan.',
          '• Defense in depth. A permission deny-list covers environment files and deploy CLIs; the hook adds static analysis of every command and fails closed. It is documented as a protection layer, not a sandbox.',
          '• Verification separated from implementation. The verifier does not inherit the conversation, cannot run commands or edit files, treats checkboxes as claims and ignores hints in the delegation message.',
          '• Skills that know their limits. Each skill says when to use it and when not to, and invoking it never authorizes running scripts or using credentials.'
        ],
        pt: [
          '• Uma fonte de instruções. O AGENTS.md concentra as regras; o arquivo específico da ferramenta só o importa junto com quatro arquivos de regras, então ferramentas de agentes diferentes leem o mesmo contexto.',
          '• Autoridade por escrito. O agente não pode escrever registros de decisão de arquitetura, inventar regras de negócio nem decidir algo marcado como pendente, e “pode implementar” autoriza uma tarefa, não o plano inteiro.',
          '• Defesa em camadas. Uma lista de negação de permissões cobre arquivos de ambiente e CLIs de deploy; o hook acrescenta análise estática de cada comando e falha fechado. Ele é documentado como camada de proteção, não como sandbox.',
          '• Verificação separada da implementação. O verificador não herda a conversa, não executa comandos nem edita arquivos, trata checkboxes como alegações e ignora pistas na mensagem de delegação.',
          '• Skills que conhecem seus limites. Cada skill diz quando usar e quando não usar, e invocá-la nunca autoriza rodar scripts ou usar credenciais.'
        ]
      },
      {
        key: 'challenges',
        en: [
          'Making the verifier strict enough to be useful. Its reports rejected work for criteria without tests, a database privilege that still allowed TRUNCATE, check results without output evidence and an end-to-end suite that failed in 3 of 4 runs on the same commit. Each rejection became a fix before the spec was marked ready.'
        ],
        pt: [
          'Deixar o verificador rígido o bastante para ser útil. Os relatórios reprovaram trabalho por critérios sem teste, por um privilégio de banco que ainda permitia TRUNCATE, por resultados de checks sem a saída como evidência e por uma suíte end-to-end que falhou em 3 de 4 execuções no mesmo commit. Cada reprovação virou correção antes de a spec ser marcada como pronta.'
        ]
      },
      {
        key: 'validation',
        en: [
          '• 9 specs, each with spec, plan, tasks and a verification record.',
          '• 17 recorded verifier runs: 8 returned NOT READY and 9 READY. The formal record of the first spec still needs a new verification.',
          '• 73 test files (unit, integration, hook and skill scripts) and 9 Playwright suites.',
          '• Acceptance runs against production, read-only and with mutations, recorded with dates and commits.'
        ],
        pt: [
          '• 9 specs, cada uma com spec, plano, tarefas e registro de verificação.',
          '• 17 execuções registradas do verificador: 8 deram NÃO PRONTA e 9 PRONTA. O registro formal da primeira spec ainda precisa de nova verificação.',
          '• 73 arquivos de teste (unitários, de integração, do hook e dos scripts das skills) e 9 suítes Playwright.',
          '• Rodadas de aceite em produção, somente leitura e com mutações, registradas com data e commit.'
        ]
      },
      {
        key: 'outcomes',
        en: [
          'Version 1 (login, catalog, requests, loan rules, returns and the Operations panel) has been in production since November 2026. The security spec (CSP with nonce, HTTP headers and rate limiting) was verified on the development branch and was waiting for release at the last update.'
        ],
        pt: [
          'A versão 1 (login, catálogo, solicitação, regras de empréstimo, devolução e painel de Operações) está em produção desde novembro de 2026. A spec de segurança (CSP com nonce, cabeçalhos HTTP e limite de requisições) foi verificada na branch de desenvolvimento e aguardava release na última atualização.'
        ]
      },
      {
        key: 'limitations',
        en: [
          'The hook is static analysis: a script in a file or code generated at runtime can escape it, and native Windows has no sandbox. The product success metric (Operations abandoning the spreadsheet after two weeks) depends on real use and is not measured yet.'
        ],
        pt: [
          'O hook é análise estática: um script em arquivo ou código gerado em tempo de execução escapa dele, e o Windows nativo não tem sandbox. O indicador de sucesso do produto (Operações abandonar a planilha depois de duas semanas) depende de uso real e ainda não foi medido.'
        ]
      }
    ]
  },
  {
    id: 'enterprise-harness',
    area: 'agentic',
    year: '2026',
    title: {
      en: 'Enterprise AI Development Harness · Agents for corporate systems',
      pt: 'Enterprise AI Development Harness · Agentes para sistemas corporativos'
    },
    summary: {
      en: 'A development harness I am building with my team for the corporate systems I work on: specialized agents and subagents, a library of reusable skills, layered instruction files, temporary task memory and governance over every change. It targets an industrial ERP stack with C#, .NET, SQL Server, T-SQL, XML metadata and .NET MAUI.',
      pt: 'Um harness de desenvolvimento que estou construindo com meu time para os sistemas corporativos em que trabalho: agentes e subagentes especializados, uma biblioteca de skills reutilizáveis, arquivos de instruções em camadas, memória temporária por tarefa e governança sobre cada alteração. Ele é voltado a uma stack de ERP industrial com C#, .NET, SQL Server, T-SQL, metadados em XML e .NET MAUI.'
    },
    evidence: ['building', 'team', 'confidential'],
    stack: [
      'Agents',
      'Subagents',
      'Skills',
      'Instruction files',
      'Context engineering',
      'C#',
      '.NET',
      'SQL Server',
      'T-SQL',
      'XML metadata',
      '.NET MAUI'
    ],
    links: {
      note: {
        en: 'Corporate initiative: there is no public repository, and internal files, prompts and systems are not published.',
        pt: 'Iniciativa corporativa: não há repositório público, e arquivos internos, prompts e sistemas não são publicados.'
      }
    },
    diagram: {
      label: {
        en: 'Planned flow of a change in the corporate harness (simplified)',
        pt: 'Fluxo planejado de uma alteração no harness corporativo (simplificado)'
      },
      steps: [
        [
          node(
            'human',
            'Developer request',
            'Pedido do desenvolvedor',
            'A developer on the team describes the change: a fix, a new screen, a query, an analysis or a review. The person stays responsible for the result.',
            'Um desenvolvedor do time descreve a alteração: uma correção, uma tela nova, uma consulta, uma análise ou uma revisão. A pessoa continua responsável pelo resultado.'
          )
        ],
        group('Context engineering', 'Engenharia de contexto', [
          node(
            'artifact',
            'Layered instructions',
            'Instruções em camadas',
            'Instruction files versioned with the code: general conventions for the whole repository plus files scoped to each technology, so a T-SQL change does not carry the rules for mobile screens.',
            'Arquivos de instruções versionados com o código: convenções gerais para todo o repositório e arquivos específicos por tecnologia, para uma alteração em T-SQL não carregar as regras das telas mobile.'
          ),
          node(
            'data',
            'Curated knowledge',
            'Conhecimento organizado',
            'Technical documentation reorganized for agents: architecture notes, conventions and references, selected per task instead of loaded all at once.',
            'Documentação técnica reorganizada para agentes: notas de arquitetura, convenções e referências, selecionadas por tarefa em vez de carregadas de uma vez.'
          ),
          node(
            'artifact',
            'Task scope',
            'Escopo da tarefa',
            'What the change may touch and what it may not, written before any agent starts, so the work and the review have the same boundary.',
            'O que a alteração pode tocar e o que não pode, escrito antes de qualquer agente começar, para o trabalho e a revisão terem o mesmo limite.'
          )
        ]),
        [
          node(
            'agent',
            'Orchestrator agent',
            'Agente orquestrador',
            'Classifies the request, decides which specialists are needed and in what order, hands each one only its slice of context and consolidates their results into one proposal.',
            'Classifica o pedido, decide quais especialistas são necessários e em que ordem, entrega a cada um só o seu recorte de contexto e consolida os resultados em uma proposta única.'
          )
        ],
        group('Specialized agents, one per domain', 'Agentes especializados, um por domínio', [
          node(
            'agent',
            'C# and .NET',
            'C# e .NET',
            'Business rules and application code in C# and .NET, following the conventions of the existing codebase.',
            'Regras de negócio e código da aplicação em C# e .NET, seguindo as convenções do código que já existe.'
          ),
          node(
            'agent',
            'Database and T-SQL',
            'Banco e T-SQL',
            'Queries, stored procedures and schema changes in SQL Server, always against development databases.',
            'Consultas, stored procedures e mudanças de estrutura no SQL Server, sempre em bancos de desenvolvimento.'
          ),
          node(
            'agent',
            'XML metadata',
            'Metadados em XML',
            'The XML metadata that describes screens and fields in the ERP, kept consistent with the database and the code.',
            'Os metadados em XML que descrevem telas e campos do ERP, mantidos coerentes com o banco e o código.'
          ),
          node(
            'agent',
            'Mobile with .NET MAUI',
            'Mobile com .NET MAUI',
            'Mobile screens and device flows built with .NET MAUI.',
            'Telas mobile e fluxos do dispositivo construídos com .NET MAUI.'
          ),
          node(
            'agent',
            'Review',
            'Revisão',
            'Reads the proposed change against the conventions and the task scope before it reaches a person.',
            'Lê a alteração proposta contra as convenções e o escopo da tarefa antes de ela chegar a uma pessoa.'
          )
        ]),
        group('Shared by every agent', 'Compartilhado por todos os agentes', [
          node(
            'tool',
            'Reusable skills',
            'Skills reutilizáveis',
            'Step-by-step procedures packaged once and reused by any agent, such as analyzing a stored procedure or tracing where a field is used.',
            'Procedimentos passo a passo empacotados uma vez e reutilizados por qualquer agente, como analisar uma stored procedure ou rastrear onde um campo é usado.'
          ),
          node(
            'data',
            'Temporary memory',
            'Memória temporária',
            'Notes kept only for the current task, such as findings, decisions made and files touched, and discarded at the end so one task does not contaminate the next.',
            'Anotações mantidas só durante a tarefa atual, como descobertas, decisões tomadas e arquivos alterados, e descartadas no fim para uma tarefa não contaminar a próxima.'
          )
        ]),
        group('Validation and governance', 'Validação e governança', [
          node(
            'guard',
            'Permissions per agent',
            'Permissões por agente',
            'Each agent can use only the tools its domain needs, and only in development environments, never in production.',
            'Cada agente usa só as ferramentas que o seu domínio precisa, e só em ambientes de desenvolvimento, nunca em produção.'
          ),
          node(
            'check',
            'Build and checks',
            'Build e verificações',
            'Every change has to build and pass the checks that fit its part of the stack, from a T-SQL script to a mobile screen.',
            'Toda alteração precisa compilar e passar nas verificações da sua parte da stack, de um script T-SQL a uma tela mobile.'
          ),
          node(
            'human',
            'Human review',
            'Revisão humana',
            'A developer reads and approves the change before any merge. When something is wrong, the request goes back to the orchestrator with more context.',
            'Um desenvolvedor lê e aprova a alteração antes de qualquer merge. Quando algo está errado, o pedido volta ao orquestrador com mais contexto.'
          )
        ]),
        [
          node(
            'output',
            'Reviewed change',
            'Alteração revisada',
            'A change the developer understands and approves, following the same delivery process as any other code.',
            'Uma alteração que o desenvolvedor entende e aprova, seguindo o mesmo processo de entrega de qualquer outro código.'
          )
        ]
      ]
    },
    sections: [
      {
        key: 'overview',
        en: [
          'This is the second harness in this section and the opposite case from EmpresTI. EmpresTI is a new product built by one person with a strict spec-driven process. This one has to work inside large corporate systems that already exist, with many technologies and many developers, where most of the effort goes into giving each agent the right slice of context.',
          'The case is presented as an architecture and an approach. Internal names, code, prompts, metrics and systems are not published.'
        ],
        pt: [
          'Este é o segundo harness desta seção e o caso oposto ao EmpresTI. O EmpresTI é um produto novo, construído por uma pessoa com um processo rígido guiado por specs. Este precisa funcionar dentro de grandes sistemas corporativos que já existem, com muitas tecnologias e muitos desenvolvedores, e a maior parte do esforço está em dar a cada agente o recorte certo de contexto.',
          'O caso é apresentado como arquitetura e abordagem. Nomes internos, código, prompts, métricas e sistemas não são publicados.'
        ]
      },
      {
        key: 'problem',
        en: [
          'A general-purpose assistant does not know how a corporate ERP is organized: how database, business rules, metadata and mobile screens connect. Loading everything into one prompt adds noise and cost; loading too little produces confident and wrong changes.'
        ],
        pt: [
          'Um assistente genérico não sabe como um ERP corporativo é organizado: como banco, regras de negócio, metadados e telas mobile se conectam. Carregar tudo em um prompt aumenta ruído e custo; carregar pouco gera alterações confiantes e erradas.'
        ]
      },
      {
        key: 'role',
        en: [
          'I take part in designing and building the structure with my team: organizing the technical documentation for agents, writing instructions and skills, defining how agents divide the work, and setting the governance rules for changes.'
        ],
        pt: [
          'Participo do desenho e da construção da estrutura com meu time: organizar a documentação técnica para agentes, escrever instruções e skills, definir como os agentes dividem o trabalho e estabelecer as regras de governança das alterações.'
        ]
      },
      {
        key: 'architecture',
        en: [
          'The diagram shows the intended flow in simplified form. It does not reproduce internal files or the real names of the agents.'
        ],
        pt: [
          'O diagrama mostra o fluxo pretendido de forma simplificada. Ele não reproduz arquivos internos nem os nomes reais dos agentes.'
        ]
      },
      {
        key: 'decisions',
        en: [
          '• Specialize by technical domain, so each agent carries less context and its instructions stay short and testable.',
          '• Keep instructions in layers: global conventions plus files scoped to each technology.',
          '• Write repeated procedures once, as skills, instead of copying them into every agent.',
          '• Keep memory temporary and scoped to one task.',
          '• Agents propose and people approve: permissions, checks and human review sit between an agent and any merge.'
        ],
        pt: [
          '• Especializar por domínio técnico, para cada agente carregar menos contexto e ter instruções curtas e testáveis.',
          '• Manter instruções em camadas: convenções globais e arquivos específicos por tecnologia.',
          '• Escrever procedimentos repetidos uma vez, como skills, em vez de copiá-los em cada agente.',
          '• Manter a memória temporária e restrita a uma tarefa.',
          '• Agentes propõem e pessoas aprovam: permissões, verificações e revisão humana ficam entre um agente e qualquer merge.'
        ]
      },
      {
        key: 'challenges',
        en: [
          'Legacy knowledge lives in people and scattered documents, so turning it into context an agent can use is most of the work. Different parts of the stack also need different validation, from a T-SQL change to a mobile screen.'
        ],
        pt: [
          'O conhecimento do legado está nas pessoas e em documentos espalhados, então transformá-lo em contexto que um agente consegue usar é a maior parte do trabalho. Partes diferentes da stack também pedem validações diferentes, de uma alteração em T-SQL a uma tela mobile.'
        ]
      },
      {
        key: 'limitations',
        en: [
          'This is work in progress. The structure is being built and its components are at different stages, so this case shows the architecture and the approach, not finished components or results. The size of the structure and anything that depends on internal authorization are left out on purpose.'
        ],
        pt: [
          'É um trabalho em andamento. A estrutura está sendo construída e os componentes estão em estágios diferentes, então este caso mostra a arquitetura e a abordagem, não componentes concluídos nem resultados. O tamanho da estrutura e tudo o que depende de autorização interna ficaram de fora de propósito.'
        ]
      }
    ]
  },
  {
    id: 'frota-ia',
    area: 'enterprise',
    year: '2026',
    title: {
      en: 'Frota IA · Two-stage contract extraction',
      pt: 'Frota IA · Extração de contratos em duas etapas'
    },
    summary: {
      en: 'A service from the fleet-management project that reads third-party vehicle contracts in PDF and returns structured data. One language model extracts, a second one reviews the extraction against the source text. The pipeline was built mostly by teammates; I handled production containers, CI and moving both stages to configurable models with contract tests.',
      pt: 'Um serviço do projeto de gestão de frota que lê contratos de veículos terceirizados em PDF e devolve dados estruturados. Um modelo de linguagem extrai e um segundo revisa a extração contra o texto original. O pipeline foi construído principalmente por colegas; eu cuidei dos containers de produção, do CI e da migração das duas etapas para modelos configuráveis, com testes de contrato.'
    },
    evidence: ['implemented', 'tested', 'team'],
    stack: [
      'Python',
      'FastAPI',
      'LLM',
      'Groq',
      'PyMuPDF',
      'Tesseract OCR',
      'SQL Server',
      'Docker',
      'GitHub Actions'
    ],
    links: {
      repo: 'https://github.com/Frota-Contratada/frota-ia'
    },
    diagram: {
      label: {
        en: 'From a contract PDF to validated JSON',
        pt: 'Do PDF do contrato ao JSON validado'
      },
      steps: [
        [
          node(
            'input',
            'PDF upload',
            'Envio do PDF',
            'FastAPI endpoint that accepts only PDF files and rejects empty or unreadable uploads with a clear error.',
            'Endpoint FastAPI que aceita só PDF e recusa arquivos vazios ou ilegíveis com erro claro.'
          )
        ],
        [
          node(
            'tool',
            'Text extraction',
            'Extração de texto',
            'PyMuPDF reads the text of each page; scanned pages go through Tesseract OCR in Portuguese, with orientation detection first.',
            'O PyMuPDF lê o texto de cada página; páginas digitalizadas passam pelo OCR do Tesseract em português, com detecção de orientação antes.'
          ),
          node(
            'data',
            'Domain lists',
            'Listas do domínio',
            'Valid vehicle and contract types come from SQL Server and are injected into the prompt, so the model chooses from real values instead of inventing them.',
            'Os tipos válidos de veículo e de contrato vêm do SQL Server e entram no prompt, para o modelo escolher entre valores reais em vez de inventar.'
          )
        ],
        [
          node(
            'model',
            'Extractor model',
            'Modelo extrator',
            'Runs in JSON mode with hidden reasoning and returns supplier, vehicles, contract, modalities, rules, an overall confidence and observations.',
            'Roda em modo JSON com raciocínio oculto e devolve fornecedor, veículos, contrato, modalidades, regras, uma confiança geral e observações.'
          )
        ],
        [
          node(
            'model',
            'Validator model',
            'Modelo validador',
            'A second, configurable model receives the extraction and the page text, corrects what disagrees with the source and keeps the same schema.',
            'Um segundo modelo, configurável, recebe a extração e o texto das páginas, corrige o que diverge da fonte e mantém o mesmo schema.'
          )
        ],
        [
          node(
            'check',
            'Failure paths',
            'Caminhos de falha',
            'Invalid JSON from the extractor returns an explicit failure shape; if the validator fails, the original is kept, an observation is added and confidence drops by 0.2.',
            'JSON inválido do extrator devolve um formato explícito de falha; se o validador falha, o original é mantido, uma observação é registrada e a confiança cai 0,2.'
          )
        ],
        [
          node(
            'output',
            'Structured JSON',
            'JSON estruturado',
            'Returned to the fleet backend, where people review it before anything is registered.',
            'Devolvido ao backend da frota, onde pessoas revisam antes de qualquer registro.'
          )
        ]
      ]
    },
    sections: [
      {
        key: 'overview',
        en: [
          'Contracted Fleet is a team project that manages third-party vehicles for a company in the JBS group. Contracts arrive as PDFs, some of them scanned, and their terms had to be typed into the system by hand. This service turns a contract into structured data that a person reviews.'
        ],
        pt: [
          'O Frota Contratada é um projeto em equipe que gerencia veículos terceirizados para uma empresa do grupo JBS. Os contratos chegam em PDF, alguns digitalizados, e os termos precisavam ser digitados à mão no sistema. Este serviço transforma um contrato em dados estruturados que uma pessoa revisa.'
        ]
      },
      {
        key: 'role',
        en: [
          '• Production container and the image build workflow in GitHub Actions.',
          '• Warning-only quality checks for the repository.',
          '• Configurable root path so the same image runs behind the staging environment.',
          '• Both stages moved to models defined by configuration, with nine contract tests.',
          'Text extraction, prompts and the extraction logic were written mainly by my teammates.'
        ],
        pt: [
          '• Container de produção e workflow de build da imagem no GitHub Actions.',
          '• Checks de qualidade em modo de alerta para o repositório.',
          '• Root path configurável para a mesma imagem rodar atrás do ambiente de homologação.',
          '• Migração das duas etapas para modelos definidos por configuração, com nove testes de contrato.',
          'A extração de texto, os prompts e a lógica de extração foram escritos principalmente pelos meus colegas.'
        ]
      },
      {
        key: 'decisions',
        en: [
          '• Models are configuration, not code: environment variables choose the extractor and the validator, and a missing API key fails at startup with a clear message.',
          '• The route never logs the extracted contract text, only page and character counts, because contracts carry commercial data.',
          '• Failures degrade instead of breaking: the caller always receives the same shape, with observations and a lower confidence.'
        ],
        pt: [
          '• Modelos são configuração, não código: variáveis de ambiente escolhem extrator e validador, e a falta da chave de API falha na inicialização com mensagem clara.',
          '• A rota nunca registra em log o texto extraído do contrato, só a contagem de páginas e caracteres, porque contratos trazem dados comerciais.',
          '• Falhas degradam em vez de quebrar: quem chama sempre recebe o mesmo formato, com observações e confiança menor.'
        ]
      },
      {
        key: 'validation',
        en: [
          'Contract tests with a mocked provider cover configuration defaults and overrides, the missing-key error, JSON mode, invalid JSON from each stage, provider errors and timeouts, and the absence of document text in logs. They test the integration contract, not extraction quality.'
        ],
        pt: [
          'Testes de contrato com o provedor simulado cobrem padrões e substituição da configuração, o erro de chave ausente, o modo JSON, JSON inválido em cada etapa, erros e timeouts do provedor e a ausência do texto do documento nos logs. Eles testam o contrato de integração, não a qualidade da extração.'
        ]
      },
      {
        key: 'limitations',
        en: [
          'There is no measured accuracy on a labelled set of real contracts yet, and the confidence value is reported by the model itself. Prompts and contract samples are not public and are not shown here.'
        ],
        pt: [
          'Ainda não há acurácia medida em um conjunto rotulado de contratos reais, e o valor de confiança é informado pelo próprio modelo. Prompts e exemplos de contratos não são públicos e não aparecem aqui.'
        ]
      }
    ]
  },
  {
    id: 'neuroanalytics',
    area: 'ml',
    year: '2026',
    title: {
      en: 'NeuroAnalytics Swift · Review classification and adjusted NPS',
      pt: 'NeuroAnalytics Swift · Classificação de avaliações e NPS ajustado'
    },
    summary: {
      en: 'A full-stack application that classifies customer reviews by sentiment and topic and recalculates NPS using what the comment actually says. The models are linear classifiers over TF-IDF features, chosen over heavier transformer options. I built the data work, the models, the API and the interface.',
      pt: 'Uma aplicação full-stack que classifica avaliações de clientes por sentimento e por tema e recalcula o NPS usando o que o comentário realmente diz. Os modelos são classificadores lineares sobre features TF-IDF, escolhidos no lugar de opções mais pesadas com transformers. Fiz o trabalho de dados, os modelos, a API e a interface.'
    },
    evidence: ['implemented', 'tested', 'ongoing', 'solo'],
    stack: [
      'scikit-learn',
      'TF-IDF',
      'LinearSVC',
      'pandas',
      'FastAPI',
      'Prisma',
      'PostgreSQL',
      'React',
      'TypeScript',
      'Docker'
    ],
    links: {
      repo: 'https://github.com/TheoMGtech/neuroanalytics-swift'
    },
    diagram: {
      label: {
        en: 'From a spreadsheet of reviews to dashboards',
        pt: 'De uma planilha de avaliações aos dashboards'
      },
      steps: [
        [
          node(
            'input',
            'CSV or XLSX upload',
            'Envio de CSV ou XLSX',
            'Authenticated FastAPI endpoint (JWT) that reads the file with pandas and normalizes column names.',
            'Endpoint FastAPI autenticado (JWT) que lê o arquivo com pandas e normaliza os nomes das colunas.'
          )
        ],
        [
          node(
            'check',
            'Validation and cleaning',
            'Validação e limpeza',
            'Checks required columns and the range of scores and store flags, then cleans the text; an empty result is rejected.',
            'Confere colunas obrigatórias e a faixa das notas e das bandeiras, depois limpa o texto; um resultado vazio é recusado.'
          )
        ],
        [
          node(
            'model',
            'Sentiment model',
            'Modelo de sentimento',
            'TF-IDF n-grams plus 9 handcrafted features (positive, negative, neutral and negation markers, ratios, mixed signals) feeding a calibrated LinearSVC. Three classes.',
            'N-gramas TF-IDF mais 9 features manuais (marcadores positivos, negativos, neutros e de negação, razões, sinais mistos) alimentando um LinearSVC calibrado. Três classes.'
          ),
          node(
            'model',
            'Topic model',
            'Modelo de tema',
            'TF-IDF with a LinearSVC over seven categories: product and quality, service, delivery, stock, price, store and other.',
            'TF-IDF com LinearSVC em sete categorias: produto e qualidade, atendimento, entrega, abastecimento, preço, loja e outros.'
          )
        ],
        [
          node(
            'service',
            'Adjusted NPS and outliers',
            'NPS ajustado e outliers',
            'When a comment’s sentiment contradicts its score, the review is reclassified (for example, a promoter with a negative comment becomes neutral). Stores with unusual results are flagged.',
            'Quando o sentimento do comentário contradiz a nota, a avaliação é reclassificada (por exemplo, um promotor com comentário negativo vira neutro). Lojas com resultados fora do padrão são sinalizadas.'
          )
        ],
        [
          node(
            'data',
            'PostgreSQL',
            'PostgreSQL',
            'Analysis history per user, accessed through Prisma.',
            'Histórico de análises por usuário, acessado via Prisma.'
          )
        ],
        [
          node(
            'output',
            'React dashboards',
            'Dashboards em React',
            'Pages for sentiment, categories, traditional versus adjusted NPS, stores and comments.',
            'Páginas de sentimento, categorias, NPS tradicional contra ajustado, lojas e comentários.'
          )
        ]
      ]
    },
    sections: [
      {
        key: 'problem',
        en: [
          'A 0 to 10 score does not say why a customer is unhappy, and a promoter who complains or a detractor who praises distorts the NPS. With more than a hundred thousand comments, nobody could read them all.'
        ],
        pt: [
          'Uma nota de 0 a 10 não diz por que o cliente está insatisfeito, e um promotor que reclama ou um detrator que elogia distorce o NPS. Com mais de cem mil comentários, ninguém conseguia ler tudo.'
        ]
      },
      {
        key: 'decisions',
        en: [
          '• Weak supervision. Only 252 comments were annotated by hand, by two people. Sentiment labels came from the NPS score as a proxy, and topic labels from keyword rules built during exploratory analysis.',
          '• Cost over size. A planned BERTimbau fine-tune was replaced by TF-IDF with handcrafted features, which trains in under a minute; a SetFit model stayed as an optional comparison that was not run.',
          '• Serving. Models load lazily, predictions run in batches, and empty comments receive a neutral default.'
        ],
        pt: [
          '• Supervisão fraca. Só 252 comentários foram anotados à mão, por duas pessoas. Os rótulos de sentimento vieram da nota NPS como proxy, e os de tema, de regras de palavras-chave criadas na análise exploratória.',
          '• Custo antes de tamanho. Um fine-tuning planejado do BERTimbau foi trocado por TF-IDF com features manuais, que treina em menos de um minuto; um modelo SetFit ficou como comparação opcional, que não foi executada.',
          '• Serviço. Os modelos carregam sob demanda, as predições rodam em lote e comentários vazios recebem um padrão neutro.'
        ]
      },
      {
        key: 'validation',
        en: [
          'Held-out test split of 15% (16,664 comments):',
          '• Sentiment, final model: accuracy 0.795, macro-F1 0.518. Baseline (TF-IDF with logistic regression): 0.694 and 0.555. The final model is better on the majority class and worse on Neutral (F1 0.17), a trade-off I keep visible.',
          '• Topics: accuracy 0.974, macro-F1 0.960, measured against the keyword labels. Those labels agreed with the human annotation only 57.5% of the time, so the number shows the model reproduces the rules, not that it matches people.',
          'Backend tests cover the NPS service, file validation, upload and health check; CI builds the backend, the frontend and the Docker images.'
        ],
        pt: [
          'Conjunto de teste separado de 15% (16.664 comentários):',
          '• Sentimento, modelo final: acurácia 0,795, F1 macro 0,518. Baseline (TF-IDF com regressão logística): 0,694 e 0,555. O modelo final acerta mais a classe majoritária e erra mais a Neutra (F1 0,17), uma troca que deixo visível.',
          '• Temas: acurácia 0,974, F1 macro 0,960, medida contra os rótulos de palavras-chave. Esses rótulos concordaram com a anotação humana só em 57,5% dos casos, então o número mostra que o modelo reproduz as regras, não que ele concorda com pessoas.',
          'Os testes do backend cobrem o serviço de NPS, a validação de arquivos, o upload e o health check; o CI faz build do backend, do frontend e das imagens Docker.'
        ]
      },
      {
        key: 'outcomes',
        en: [
          'All comments were classified, traditional and adjusted NPS were compared by store and management type, and stores with a declining monthly trend were detected with a simple linear regression. Business figures from the dataset are not published here.'
        ],
        pt: [
          'Todos os comentários foram classificados, o NPS tradicional e o ajustado foram comparados por loja e por tipo de gestão, e lojas com tendência mensal de queda foram detectadas com uma regressão linear simples. Os números de negócio da base não são publicados aqui.'
        ]
      },
      {
        key: 'limitations',
        en: [
          'The trained model files are not versioned in the repository, so a fresh clone falls back to default labels. Confidence for SVM decision scores is a heuristic, labels are weak, and there is no human-labelled test set of meaningful size yet. The project is still in progress.'
        ],
        pt: [
          'Os arquivos dos modelos treinados não estão versionados no repositório, então um clone novo usa rótulos padrão. A confiança dos scores de decisão do SVM é uma heurística, os rótulos são fracos e ainda não há um conjunto de teste rotulado por pessoas com tamanho relevante. O projeto continua em andamento.'
        ]
      }
    ]
  },
  {
    id: 'chat-gabarito',
    area: 'ml',
    year: '2025',
    title: {
      en: 'Chat Gabarito · An assistant with a judge',
      pt: 'Chat Gabarito · Um assistente com juiz'
    },
    summary: {
      en: 'A real-time chat between a customer and an attendant where a Gemini assistant can join. Before an AI answer is shown, a second model call judges it: only approved answers are published and, when requested, spoken.',
      pt: 'Um chat em tempo real entre cliente e atendente em que um assistente Gemini pode entrar na conversa. Antes de uma resposta da IA aparecer, uma segunda chamada de modelo a avalia: só respostas aprovadas são publicadas e, quando pedido, faladas.'
    },
    evidence: ['implemented', 'prototype'],
    stack: ['Python', 'Flask', 'Socket.IO', 'Gemini', 'LangChain', 'gTTS', 'Render'],
    links: {
      repo: 'https://github.com/TheoMGtech/chat-gabarito',
      demo: 'https://chat-gabarito.onrender.com/',
      demoNote: {
        en: 'Hosted on a free tier, so the first load can take a while.',
        pt: 'Hospedado em plano gratuito, então o primeiro carregamento pode demorar.'
      }
    },
    diagram: {
      label: {
        en: 'From a message to a reviewed, spoken answer',
        pt: 'Da mensagem à resposta revisada e falada'
      },
      steps: [
        [
          node(
            'input',
            'Customer window',
            'Janela do cliente',
            'Text and images, with switches for AI answer, audio and judge.',
            'Texto e imagens, com chaves para resposta com IA, áudio e juiz.'
          )
        ],
        [
          node(
            'service',
            'Flask route',
            'Rota Flask',
            'Saves uploads, appends the message to the session log and broadcasts it over Socket.IO to both windows.',
            'Salva os anexos, grava a mensagem no log da sessão e a transmite por Socket.IO para as duas janelas.'
          )
        ],
        [
          node(
            'model',
            'Assistant',
            'Assistente',
            'Gemini 1.5 Flash receives the question and any images in a single multimodal request.',
            'O Gemini 1.5 Flash recebe a pergunta e as imagens em uma única requisição multimodal.'
          )
        ],
        [
          node(
            'model',
            'Judge',
            'Juiz',
            'A second call through LangChain, at temperature 0.3, with a rubric: is it correct, is it clear for a technical high-school student, is the next step well framed? It answers approved or rejected, with an improved version.',
            'Uma segunda chamada via LangChain, com temperatura 0,3 e uma rubrica: está correta, está clara para um aluno do ensino técnico, o próximo passo está bem formulado? Responde aprovado ou reprovado, com uma versão melhorada.'
          )
        ],
        [
          node(
            'check',
            'Gate',
            'Portão',
            'The assistant’s answer is published only when the verdict is approved; otherwise only the judge’s review appears in the chat.',
            'A resposta do assistente só é publicada quando o veredito é aprovado; senão, só a revisão do juiz aparece no chat.'
          ),
          node(
            'tool',
            'Text-to-speech',
            'Texto para fala',
            'Approved answers can be converted to MP3 with gTTS and sent to the browser as base64, played like a voice message.',
            'Respostas aprovadas podem virar MP3 com gTTS e ir para o navegador em base64, tocadas como mensagem de voz.'
          )
        ],
        [
          node(
            'output',
            'Both windows update',
            'As duas janelas atualizam',
            'Customer and attendant see the same history in real time.',
            'Cliente e atendente veem o mesmo histórico em tempo real.'
          )
        ]
      ]
    },
    sections: [
      {
        key: 'overview',
        en: [
          'A second-year project in the technical program in data and software development. The idea was to put a language model inside an ordinary support conversation and decide when its answer deserves to reach the customer.'
        ],
        pt: [
          'Um projeto do segundo ano do curso técnico em dados e desenvolvimento de sistemas. A ideia era colocar um modelo de linguagem dentro de uma conversa comum de atendimento e decidir quando a resposta dele merece chegar ao cliente.'
        ]
      },
      {
        key: 'decisions',
        en: [
          '• The judge is a gate, not a comment: an unapproved answer never reaches the customer.',
          '• Lower temperature for the judge than for the assistant, to make the review more stable.',
          '• Every external call (assistant, judge, speech) catches its own errors and returns a safe message, so the chat keeps working when a service fails.',
          '• WebSockets through Flask-SocketIO with an eventlet worker, deployed with Gunicorn on Render.'
        ],
        pt: [
          '• O juiz é um portão, não um comentário: resposta não aprovada nunca chega ao cliente.',
          '• Temperatura menor para o juiz do que para o assistente, para a revisão ficar mais estável.',
          '• Cada chamada externa (assistente, juiz, fala) trata os próprios erros e devolve uma mensagem segura, então o chat continua funcionando quando um serviço falha.',
          '• WebSockets com Flask-SocketIO e worker eventlet, com deploy em Gunicorn no Render.'
        ]
      },
      {
        key: 'limitations',
        en: [
          'Approval is detected by matching a word in the judge’s answer instead of a structured output. Assistant and judge come from the same model family, so their mistakes can be correlated. History lives in log files and there are no automated tests: it is a working prototype, not a production service.'
        ],
        pt: [
          'A aprovação é detectada procurando uma palavra na resposta do juiz, em vez de uma saída estruturada. Assistente e juiz são da mesma família de modelos, então os erros podem ser correlacionados. O histórico fica em arquivos de log e não há testes automatizados: é um protótipo funcional, não um serviço de produção.'
        ]
      }
    ]
  },
  {
    id: 'cognitive-debt',
    area: 'research',
    year: '2025',
    title: {
      en: 'The Cognitive Debt of AI · Reading a study interactively',
      pt: 'A Dívida Cognitiva da IA · Ler um estudo de forma interativa'
    },
    summary: {
      en: 'An interactive single-page version of the study “Your Brain on ChatGPT” (Kosmyna et al., 2025), built for a class seminar. The research, the data and the conclusions belong to the original authors; I designed and built the interface.',
      pt: 'Uma versão interativa, em página única, do estudo “Your Brain on ChatGPT” (Kosmyna et al., 2025), feita para um seminário da escola. A pesquisa, os dados e as conclusões são dos autores originais; eu desenhei e construí a interface.'
    },
    evidence: ['implemented', 'prototype'],
    stack: ['JavaScript', 'Tailwind CSS', 'Chart.js', 'Gemini API', 'Text-to-speech'],
    links: {
      repo: 'https://github.com/TheoMGtech/Your-Brain-on-ChatGPT',
      demo: 'https://your-brain-on-chat-gpt.vercel.app/'
    },
    sections: [
      {
        key: 'overview',
        en: [
          'The original study recruited 54 participants and split them into three groups to write essays with a language model, with a search engine or with no tools, while EEG recorded brain activity; 18 of them returned for a fourth session with the conditions swapped. It was published as a preprint in 2025.'
        ],
        pt: [
          'O estudo original recrutou 54 participantes e os dividiu em três grupos para escrever redações com um modelo de linguagem, com um buscador ou sem ferramentas, enquanto um EEG registrava a atividade cerebral; 18 deles voltaram para uma quarta sessão com as condições trocadas. Ele foi publicado como preprint em 2025.'
        ]
      },
      {
        key: 'architecture',
        en: [
          '• One HTML file in vanilla JavaScript, styled with Tailwind.',
          '• Chart.js charts for brain connectivity by frequency band (selectable), citation failures by group and perceived authorship of the essay.',
          '• Search that highlights terms across the page.',
          '• Gemini buttons that generate an extra analysis and a debate question.',
          '• Read-aloud buttons that call a Gemini speech model and convert the raw PCM audio into a WAV file in the browser.'
        ],
        pt: [
          '• Um único arquivo HTML em JavaScript puro, estilizado com Tailwind.',
          '• Gráficos em Chart.js de conectividade cerebral por banda de frequência (selecionável), falhas de citação por grupo e autoria percebida da redação.',
          '• Busca que destaca os termos na página.',
          '• Botões com Gemini que geram uma análise extra e uma pergunta para debate.',
          '• Botões de leitura em voz alta que chamam um modelo de fala do Gemini e convertem o áudio PCM bruto em WAV no navegador.'
        ]
      },
      {
        key: 'limitations',
        en: [
          '• About the science: a small sample, a preprint and one writing task. The page shows associations the authors measured; it does not prove that AI use causes cognitive decline.',
          '• About the build: the public version ships without an API key, so the generation and read-aloud buttons only work where a key is configured. The search treats input as a regular expression, so some special characters can break it, and there are no automated tests.'
        ],
        pt: [
          '• Sobre a ciência: amostra pequena, preprint e uma única tarefa de escrita. A página mostra associações medidas pelos autores; ela não prova que o uso de IA causa declínio cognitivo.',
          '• Sobre a construção: a versão pública vai sem chave de API, então os botões de geração e de leitura só funcionam onde há uma chave configurada. A busca trata o texto digitado como expressão regular, então alguns caracteres especiais a quebram, e não há testes automatizados.'
        ]
      }
    ]
  }
];
