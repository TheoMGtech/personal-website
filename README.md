<div align="center">

# Theo Martins — Personal Portfolio

**Portfólio profissional bilíngue para apresentar experiência, projetos, competências e trajetória em software, dados e inteligência artificial.**

[![HTML5](https://img.shields.io/badge/HTML5-Semantic-111827?logo=html5)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-Responsive-111827?logo=css3)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-111827?logo=javascript)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Languages](https://img.shields.io/badge/Languages-PT%20%7C%20EN-111827)](#principais-recursos)
[![CI](https://github.com/TheoMGtech/personal-website/actions/workflows/ci.yml/badge.svg)](https://github.com/TheoMGtech/personal-website/actions/workflows/ci.yml)
[![Deployment](https://img.shields.io/badge/Deploy-GitHub%20Pages-111827?logo=github)](#publicação)

[LinkedIn](https://www.linkedin.com/in/theo-shc-martins/) · [GitHub](https://github.com/TheoMGtech) · [Instagram](https://www.instagram.com/theteumartins__/)

</div>

<p align="center">
  <img src="assets/og-image.png" alt="Prévia do portfólio profissional de Theo Martins" width="100%">
</p>

## Sobre o projeto

Este repositório contém meu website pessoal e profissional, criado para funcionar como uma apresentação centralizada da minha trajetória em **desenvolvimento de software, backend, dados, inteligência artificial, automação e sistemas corporativos**.

O objetivo é oferecer a recrutadores, empresas, universidades e parceiros uma visão rápida e organizada sobre quem sou, as experiências que construí, os problemas que já resolvi e as tecnologias com as quais trabalho.

O projeto foi desenvolvido sem frameworks ou dependências externas de execução. Toda a experiência é construída com **HTML, CSS e JavaScript puro**, o que mantém o site leve, rápido e simples de publicar.

## Principais recursos

- Interface responsiva para desktop, tablet e celular.
- Conteúdo completo em **português e inglês**.
- Alternância entre tema claro e escuro com preferência salva no navegador.
- Seções de apresentação, experiência, projetos, competências, conquistas, formação e contato.
- Projetos organizados por categorias, com filtros e estudos de caso em modal.
- Links para repositórios públicos e demonstrações disponíveis.
- Currículo separado e otimizado para impressão ou exportação em PDF.
- Espaços preparados para fotos profissionais e imagens de projetos.
- Animações de entrada, navegação ativa e botão de retorno ao topo.
- SEO com metadados, Open Graph e dados estruturados em JSON-LD.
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
theo-portfolio/
├── assets/
│   ├── favicon.svg
│   ├── og-image.png
│   ├── profile-placeholder.svg
│   ├── photo-kart.svg
│   ├── photo-presentation.svg
│   ├── photo-project.svg
│   ├── photo-team.svg
│   └── photo-work.svg
├── curriculo.html
├── eslint.config.js
├── index.html
├── lighthouserc.json
├── manifest.webmanifest
├── package.json
├── playwright.config.js
├── robots.txt
├── script.js
├── stylelint.config.js
├── styles.css
├── tests/
│   └── portfolio.spec.js
└── README.md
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
npm run check:links
npm test
npm run lighthouse
```

Para executar a validação completa:

```bash
npm run validate
```

A pipeline de CI roda em Pull Requests e em pushes para a `main`. Ela valida formatação, HTML, CSS, JavaScript, links internos, testes de fumaça com Playwright e métricas do Lighthouse CI.

## Personalização

### Informações principais

Os textos institucionais e profissionais estão definidos em `index.html`. Links, metadados, descrição, cargo e redes sociais também podem ser atualizados nesse arquivo.

### Traduções

As versões em português e inglês estão no objeto `translations`, dentro de `script.js`.

```javascript
const translations = {
  pt: {
    // conteúdo em português
  },
  en: {
    // conteúdo em inglês
  }
};
```

### Projetos

Os cards, categorias, tecnologias, links e estudos de caso são gerados pelo array `projects`, também localizado em `script.js`.

Cada projeto pode conter:

- título e descrição em dois idiomas;
- categoria e status;
- tecnologias utilizadas;
- impacto e aprendizados;
- link para o GitHub;
- link para demonstração;
- indicação de projeto privado.

### Fotos

Substitua os arquivos SVG da pasta `assets/` por imagens reais, mantendo os mesmos nomes, ou altere os caminhos no HTML.

Para melhores resultados:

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

Após a publicação, atualize no `index.html`:

- URL principal do JSON-LD;
- imagem Open Graph;
- tag `canonical`, caso utilize domínio próprio;
- links de demonstração no README, se existirem.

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
- Fallback de imagem para evitar falhas na apresentação do perfil.

## Checklist antes da publicação

- [ ] Inserir fotos profissionais reais.
- [ ] Confirmar datas, cargos, métricas e premiações.
- [ ] Revisar os textos em português e inglês.
- [ ] Testar todos os links de projetos e demonstrações.
- [ ] Atualizar a URL pública nos metadados.
- [ ] Testar o site em dispositivos móveis.
- [ ] Verificar o currículo impresso e exportado em PDF.
- [ ] Conferir se nenhuma informação confidencial foi incluída.

## Contato

**Theo Martins**  
Software, dados, inteligência artificial e engenharia aplicada.

- [LinkedIn](https://www.linkedin.com/in/theo-shc-martins/)
- [GitHub](https://github.com/TheoMGtech)
- [Instagram](https://www.instagram.com/theteumartins__/)
- E-mail: `martinstech.int@gmail.com`

## Licença

Este projeto contém código, textos, identidade profissional e informações pessoais de Theo Martins. Na ausência de um arquivo de licença específico, todos os direitos permanecem reservados.

O código pode ser consultado para fins educacionais e de referência, mas sua reprodução, redistribuição ou uso comercial requer autorização prévia.

---

<div align="center">
  Desenvolvido por <a href="https://github.com/TheoMGtech">Theo Martins</a>.
</div>
