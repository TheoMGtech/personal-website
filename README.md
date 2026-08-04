# Portfólio profissional — Theo Martins

Website estático, responsivo e bilíngue (PT/EN), pronto para publicar em GitHub Pages, Vercel ou Netlify.

## Arquivos principais

- `index.html`: portfólio completo.
- `styles.css`: identidade visual e responsividade.
- `script.js`: idioma, tema, filtros, projetos, modal e interações.
- `curriculo.html`: currículo ATS-friendly, com botão para imprimir ou salvar em PDF.
- `assets/`: favicon, imagem para compartilhamento e placeholders de fotos.

## Personalização recomendada

1. **Foto principal:** em `index.html`, substitua a URL do avatar do GitHub por uma foto profissional local, por exemplo `assets/theo-perfil.jpg`.
2. **Galeria:** troque os arquivos `photo-work.svg`, `photo-kart.svg`, `photo-presentation.svg`, `photo-team.svg` e `photo-project.svg` por fotos reais mantendo os mesmos nomes, ou altere os caminhos no HTML.
3. **Projetos:** edite o array `projects` em `script.js` para atualizar descrições, links, tecnologias e resultados.
4. **Currículo:** revise datas, métricas e informações públicas antes de enviar a recrutadores.
5. **Domínio:** após publicar, substitua a URL no bloco JSON-LD e adicione uma tag `link rel="canonical"` no `index.html`.
6. **Informações corporativas:** mantenha apenas descrições autorizadas e evite publicar nomes de tabelas, credenciais, código proprietário ou detalhes internos.

## Publicar no GitHub Pages

1. Crie um repositório público, por exemplo `portfolio`.
2. Envie todos os arquivos desta pasta para a branch `main`.
3. Abra **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione `main` e a pasta `/root`.

## Publicar na Vercel

1. Importe o repositório na Vercel.
2. Framework preset: **Other**.
3. Build command: deixe vazio.
4. Output directory: `.`

## Checklist antes de divulgar

- [ ] Inserir fotos profissionais reais.
- [ ] Confirmar datas e métricas.
- [ ] Revisar versão em inglês.
- [ ] Testar links do GitHub e demos.
- [ ] Abrir `curriculo.html`, imprimir e salvar uma cópia em PDF.
- [ ] Testar no celular.
- [ ] Publicar em domínio próprio.
