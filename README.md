<div align="center">

# Theo Correia Martins — Personal Portfolio

**Portfólio profissional bilíngue para apresentar experiência, projetos, competências e trajetória em software, dados e inteligência artificial.**

[![HTML5](https://img.shields.io/badge/HTML5-Semantic-111827?logo=html5)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-Responsive-111827?logo=css3)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-111827?logo=javascript)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Languages](https://img.shields.io/badge/Languages-EN%20%7C%20PT-111827)](#principais-recursos)
[![CI](https://github.com/TheoMGtech/personal-website/actions/workflows/ci.yml/badge.svg)](https://github.com/TheoMGtech/personal-website/actions/workflows/ci.yml)
[![Deployment](https://img.shields.io/badge/Deploy-GitHub%20Pages-111827?logo=github)](#publicação)

[LinkedIn](https://www.linkedin.com/in/theo-shc-martins/) · [GitHub](https://github.com/TheoMGtech) · [Instagram](https://www.instagram.com/theteumartins__/)

</div>

<p align="center">
  <img src="assets/og-image.png" alt="Imagem de compartilhamento do portfólio de Theo Correia Martins" width="100%">
</p>

## Sobre o projeto

Este repositório contém meu website pessoal e profissional, criado para funcionar como uma apresentação centralizada da minha trajetória em **desenvolvimento de software, backend, dados, inteligência artificial, automação e sistemas corporativos**.

O objetivo é oferecer a recrutadores, empresas, universidades e parceiros uma visão rápida e organizada sobre quem sou, as experiências que construí, os problemas que já resolvi e as tecnologias com as quais trabalho.

O projeto foi desenvolvido sem frameworks ou dependências externas de execução. Toda a experiência é construída com **HTML, CSS e JavaScript puro**, o que mantém o site leve, rápido e simples de publicar.

## Principais recursos

- Interface responsiva para desktop, tablet e celular.
- Conteúdo completo em **inglês (padrão) e português**, com troca sem recarregar a página, `?lang=pt` na URL e escolha salva no navegador.
- Alternância entre tema claro e escuro com preferência salva no navegador.
- Seções de apresentação, experiência, projetos, competências, conquistas, formação e contato.
- Projetos organizados por categorias, com filtros, visual próprio por projeto e estudos de caso em modal.
- Carrosséis acessíveis de conquistas e galeria (setas, indicadores, teclado e gesto de arrastar) e faixas de logos com botão de pausa.
- Links para repositórios públicos e demonstrações disponíveis.
- Currículo separado e otimizado para impressão ou exportação em PDF.
- Animações de entrada, navegação ativa e botão de retorno ao topo.
- SEO com metadados, canonical, `hreflang`, Open Graph, Twitter Cards, `sitemap.xml` e dados estruturados em JSON-LD.
- Manifesto web para instalação como aplicação e identidade visual própria.
- Recursos de acessibilidade, incluindo HTML semântico, navegação por teclado, `skip link`, atributos ARIA e respeito a `prefers-reduced-motion`.

## Tecnologias utilizadas

| Área               | Tecnologias                                                                        |
| ------------------ | ---------------------------------------------------------------------------------- |
| Estrutura          | HTML5 semântico                                                                    |
| Estilização        | CSS3, Grid, Flexbox, custom properties e media queries                             |
| Interatividade     | JavaScript Vanilla e Web APIs                                                      |
| Persistência local | `localStorage`                                                                     |
| Animações          | `IntersectionObserver`                                                             |
| Acessibilidade     | ARIA, navegação por teclado e redução de movimento                                 |
| SEO                | Open Graph, Twitter Cards e Schema.org/JSON-LD                                     |
| Qualidade          | Prettier, ESLint, Stylelint, html-validate, Linkinator, Playwright e Lighthouse CI |
| Publicação         | GitHub Pages via GitHub Actions                                                    |

## Estrutura do repositório

```text
personal-website/
├── assets/                  # fotos, logos, favicon e imagem de compartilhamento
├── index.html               # página principal (texto estático em inglês)
├── curriculo.html           # currículo em inglês e português, pronto para impressão
├── data.js                  # traduções (en/pt) e dados dos projetos
├── ai-cases.js              # estudos de caso técnicos da seção de IA (carregados sob demanda)
├── script.js                # carregador leve que importa app.js sob demanda
├── app.js                   # idioma, tema, projetos, modal, carrosséis e menu
├── styles.css
├── manifest.webmanifest
├── robots.txt
├── sitemap.xml
├── tests/portfolio.spec.js  # testes Playwright (desktop e mobile)
└── tools/
    ├── i18n.mjs             # sincroniza/verifica index.html com data.js
    ├── og/                  # modelo e script da imagem de compartilhamento
    ├── prepare-pages-artifact.mjs
    └── run-lighthouse.mjs
```

## Executando localmente

Nenhuma instalação é necessária para abrir o site, mas as ferramentas de qualidade usam Node.js.

### Opção 1 — Abrir diretamente

Clone o repositório e abra o arquivo `index.html` no navegador.

```bash
git clone https://github.com/TheoMGtech/personal-website.git
cd personal-website
```

### Opção 2 — Servidor local

Para evitar limitações de arquivos locais e testar o comportamento mais próximo da produção:

```bash
python -m http.server 8000
```

Depois, acesse:

```text
http://localhost:8000
```

### Opção 3 — Ambiente de validação

Instale as dependências de desenvolvimento:

```bash
npm install
```

Execute um servidor local com cache desabilitado:

```bash
npm run serve
```

Depois, acesse:

```text
http://127.0.0.1:4173
```

## Qualidade e CI

O repositório possui uma esteira de validação para manter o site estável antes de qualquer alteração entrar na `main`.

Comandos principais:

```bash
npm run format:check
npm run lint:html
npm run lint:css
npm run lint:js
npm run i18n:check
npm run check:links
npm test
npm run lighthouse
```

Para executar a validação completa:

```bash
npm run validate
```

A pipeline de CI roda em Pull Requests e em pushes para a `main`. Ela valida formatação, HTML, CSS, JavaScript, sincronia das traduções, links internos, testes de fumaça com Playwright e métricas do Lighthouse CI.

## Personalização

### Textos e traduções

Todo o texto do site fica em `data.js`, no objeto `translations` (`en` e `pt`). O `index.html` traz a versão em inglês já escrita no HTML, para que a página carregue rápido e seja indexada em inglês; cada elemento traduzível tem um atributo `data-i18n` (texto), `data-i18n-aria` (`aria-label`) ou `data-i18n-alt` (`alt`).

Depois de editar `data.js`:

```bash
npm run i18n:sync   # escreve o inglês de data.js no index.html e formata
npm run i18n:check  # falha se o HTML e data.js estiverem diferentes (roda na CI)
```

### Projetos

Os cards e estudos de caso são gerados pelo array `projects`, também em `data.js`. Cada projeto tem título, descrição, impacto, desafio, solução e aprendizado nos dois idiomas, categorias (`enterprise`, `engineering`, `ai`, `product`, `academic`), status, tecnologias, links opcionais (`github`, `demo`), `private` e um `visual`:

- `image`: foto do projeto;
- `spec`: bloco em estilo de código com dados técnicos;
- `bars`: gráfico de barras simples (por exemplo, a simulação do YBY).

### Seção de IA

A seção `#ia` tem quatro áreas em `index.html`. Cada área abre com `<details>` (funciona sem JavaScript e com teclado) e mostra conceitos e botões `data-case="<id>"`. Os textos das áreas ficam em `translations` (`ai.*`), como o resto do site.

Os estudos de caso ficam em `ai-cases.js`, carregado só quando alguém abre um caso. Cada caso tem `id`, `area`, `year`, `title`, `summary`, `evidence` (chaves de `case.evidence.*`), `stack`, `links` públicos, um `diagram` opcional (etapas com nós em paralelo) e `sections` na ordem `overview`, `problem`, `role`, `architecture`, `decisions`, `challenges`, `validation`, `outcomes` e `limitations`. Seções ausentes não aparecem. Linhas que começam com `• ` viram lista.

Para adicionar um caso: inclua o objeto em `ai-cases.js` e um botão `data-case` na área certa do `index.html`, com a linha de descrição em `translations`. Só publique o que estiver comprovado no repositório público do projeto.

### Imagem de compartilhamento

`assets/og-image.png` (1200×630) é gerada a partir de `tools/og/og-image.html`:

```bash
npm run og:image
```

### Fotos

As fotos ficam em `assets/`. A foto de perfil do topo é `assets/profile-photo.jpg`. Para melhores resultados:

- utilize imagens otimizadas em `.webp`, `.jpg` ou `.png`;
- mantenha nomes de arquivos sem espaços;
- escreva textos alternativos objetivos;
- evite publicar imagens ou informações corporativas sem autorização.

### Currículo

O arquivo `curriculo.html` funciona de forma independente e possui layout preparado para impressão. Abra-o no navegador e utilize **Imprimir → Salvar como PDF**.

## Publicação

### GitHub Pages

1. Acesse **Settings → Pages** no repositório.
2. Em **Build and deployment**, selecione **GitHub Actions**.
3. Faça merge de uma Pull Request aprovada para a branch `main`.
4. Aguarde o workflow **Deploy GitHub Pages** validar o site e publicar o artefato estático.

O site assume o endereço `https://theomgtech.github.io/personal-website/`. Se o endereço mudar (por exemplo, com domínio próprio), atualize `canonical`, `hreflang`, Open Graph e JSON-LD em `index.html`, o `canonical` de `curriculo.html`, `sitemap.xml` e `robots.txt`.

## Fluxo de trabalho

Use branches curtas e descritivas:

```text
feature/nome-da-feature
fix/nome-do-problema
docs/nome-da-documentacao
chore/nome-da-manutencao
```

Padrão recomendado de commits:

```text
feat: adiciona seção de certificações
fix: corrige navegação no modo mobile
docs: atualiza instruções de publicação
style: formata arquivos do portfólio
chore: configura workflow de integração contínua
```

Configuração recomendada para a branch `main` no GitHub:

- exigir Pull Request antes do merge;
- exigir que os status checks da pipeline passem;
- exigir resolução das conversas da Pull Request;
- bloquear force push;
- bloquear exclusão da branch;
- manter histórico linear;
- usar squash merge.

## Boas práticas adotadas

- Conteúdo profissional orientado a resultados e impacto.
- Separação entre informações públicas e estudos de caso corporativos.
- Código organizado por responsabilidade: estrutura, estilo e comportamento.
- Design adaptável e sem dependência de bibliotecas de interface.
- Preferências de idioma e tema persistidas localmente.
- Links externos abertos com proteção `noopener noreferrer`.

## Checklist antes da publicação

- [ ] Confirmar datas, cargos, métricas e premiações nos dois idiomas.
- [ ] Testar todos os links de projetos e demonstrações.
- [ ] Testar o site em dispositivos móveis.
- [ ] Verificar o currículo impresso e exportado em PDF.
- [ ] Conferir se nenhuma informação confidencial foi incluída.

## Contato

**Theo Correia Martins**  
Software, dados e engenharia aplicada.

- [LinkedIn](https://www.linkedin.com/in/theo-shc-martins/)
- [GitHub](https://github.com/TheoMGtech)
- [Instagram](https://www.instagram.com/theteumartins__/)
- E-mail: `martinstech.int@gmail.com`

## Licença

Este projeto contém código, textos, identidade profissional e informações pessoais de Theo Correia Martins. Na ausência de um arquivo de licença específico, todos os direitos permanecem reservados.

O código pode ser consultado para fins educacionais e de referência, mas sua reprodução, redistribuição ou uso comercial requer autorização prévia.

---

<div align="center">
  Desenvolvido por <a href="https://github.com/TheoMGtech">Theo Correia Martins</a>.
</div>
