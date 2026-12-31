# Lecabe Landing

Landing page moderna da Lecabe criada com Vue 3, TypeScript e Tailwind CSS, seguindo a identidade visual da marca.

## ✨ Funcionalidades

- 🌍 **Suporte Multi-idioma** - Português, Inglês e Francês
- 🌓 **Dark Mode** - Tema claro/escuro com persistência
- 🎨 **Identidade Visual Lecabe** - Cores e tipografia da marca (Axiforma)
- ✨ **Animações Suaves** - Transições e animações ao scroll
- 📱 **100% Responsivo** - Design mobile-first
- ♿ **Acessível** - ARIA labels e navegação por teclado
- 🎯 **SEO Otimizado** - Meta tags, Open Graph, Schema

## 🚀 Tecnologias

- **Vue 3.5** - Framework JavaScript progressivo com Composition API
- **TypeScript 5.9** - JavaScript com tipagem estática
- **Vite 7.1** - Build tool ultra-rápido
- **Tailwind CSS 3.4** - Framework CSS utility-first
- **Pinia 3.0** - Gerenciamento de estado
- **Vue Router 4.6** - Roteamento oficial do Vue
- **Vue I18n 9** - Internacionalização
- **@vueuse/core** - Utilitários composable do Vue
- **ESLint & Prettier** - Linting e formatação de código

## 📦 Instalação

As dependências já foram instaladas. Caso precise reinstalar:

```bash
npm install
```

## 🛠️ Desenvolvimento

Para iniciar o servidor de desenvolvimento:

```bash
npm run dev
```

O projeto estará disponível em `http://localhost:5173`

## 🏗️ Build

Para fazer o build de produção:

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist/`

## 👀 Preview

Para visualizar o build de produção localmente:

```bash
npm run preview
```

## 🚢 Hospedagem

- **Imagem**: o `Dockerfile` gera as páginas com `npm run build` e as entrega com nginx, na porta 80
- **Regras do servidor**: `hosting/nginx.conf` traz os cabeçalhos, os redirecionamentos, o cache e o 404. Os cabeçalhos também estão em `vercel.json`: mudou um, mude o outro
- **Endereço de teste**: qualquer endereço diferente de `www.lecabe.com.br` responde com `noindex`

## 🎨 Formatação e Linting

Formatar código:

```bash
npm run format
```

Executar linting:

```bash
npm run lint
```

## 📁 Estrutura do Projeto

```
├── public/
│   └── assets/
│       ├── fonts/      # Fontes Axiforma
│       ├── logos/      # Logos da Lecabe
│       └── images/     # Imagens (puzzle piece SVG)
├── scripts/            # Páginas estáticas, sitemap e verificações
├── src/
│   ├── animations/     # Animações da página inicial (GSAP)
│   ├── assets/         # CSS e recursos
│   │   ├── fonts.css   # Definições de fontes
│   │   ├── landing/    # Estilos comuns da página inicial
│   │   └── main.css    # CSS principal com Tailwind
│   ├── components/     # Componentes reutilizáveis
│   │   ├── layout/     # Header, Footer
│   │   ├── ServiceCard.vue
│   │   ├── ContactForm.vue
│   │   ├── FloatingContactButton.vue
│   │   ├── LanguageSwitcher.vue
│   │   └── ThemeToggle.vue
│   ├── composables/    # Composition functions
│   │   ├── useAnimations.ts
│   │   └── useScrollAnimation.ts
│   ├── data/           # Conteúdo da página inicial
│   ├── layouts/        # Molduras das páginas
│   ├── locales/        # Arquivos de tradução
│   │   ├── pt.json
│   │   ├── en.json
│   │   └── fr.json
│   ├── plugins/        # Plugins Vue
│   │   └── i18n.ts
│   ├── router/         # Configuração de rotas
│   ├── stores/         # Stores Pinia
│   │   ├── locale.ts   # Gerenciamento de idioma
│   │   ├── theme.ts    # Dark mode
│   │   └── contact.ts  # Formulário de contato
│   ├── types/          # TypeScript types
│   ├── utils/          # Utilitários
│   ├── views/          # Páginas/Views
│   ├── App.vue         # Componente raiz
│   └── main.ts         # Ponto de entrada
├── index.html          # Template HTML
├── vite.config.ts      # Configuração Vite
├── tailwind.config.js  # Configuração Tailwind + cores da marca
└── tsconfig.json       # Configuração TypeScript
```

## 📝 Convenções de Código

Este projeto segue os princípios SOLID e Object Calisthenics conforme definido nas regras do projeto.

## 🎨 Identidade Visual

### Cores da Marca

```css
primary: #4f52ff          /* Roxo principal */
dark-primary: #3c3fbb     /* Roxo escuro */
medium-primary: #7476ff   /* Roxo médio */
medium-dark-primary: #2f2a6d /* Roxo médio escuro */
light-primary: #9ccfff    /* Azul claro */
alternative: #2fe0b0      /* Verde alternativo */
gray: #aab2c8             /* Cinza */
light: #f4f5ff            /* Claro */
dark: #1e1e2f             /* Escuro */
```

### Tipografia

- **Fonte Principal**: Axiforma (Regular, Medium, SemiBold, Bold, Black)
- **Fonte Fallback**: Inter, system-ui, sans-serif

## 🌟 Componentes Principais

### Layout
- **Header**: Navegação sticky com logo, menu, switcher de idioma e theme toggle
- **Footer**: Links sociais, políticas e copyright
- **FloatingContactButton**: Botão flutuante com opções de contato (WhatsApp, Email, Phone)

### Página inicial
- **Layout**: `src/layouts/LandingLayout.vue`, usado por `/`, pelos guias e pelas páginas de texto; as outras usam `DefaultLayout.vue`
- **Componentes**: `src/components/landing/`, um por seção
- **Textos e números**: `src/data/landing/`, separados dos componentes
- **Animações**: `src/animations/landing/` (GSAP), ligadas aos componentes por `src/composables/landing/`; com "reduzir movimento" a página aparece pronta

### Páginas prontas para os buscadores
- **HTML de cada página**: `npm run build` grava todas as rotas que têm `meta.head` (`scripts/prerender.mjs`), a página 404 e o `sitemap.xml`
- **Título e descrição**: na rota, com os textos em `src/locales/` ou em `src/data/landing/seo.ts`; as funções ficam em `src/data/seo/pageHeads.ts`
- **Fora do Google**: `hiddenFromSearch(...)` na rota põe `noindex` e tira a página do sitemap
- **Cliques de contato**: eventos `contact_whatsapp` e `contact_email`, com o lugar do clique em `contact_place` (`src/plugins/contactTracking.ts`); basta pôr `data-contact-place` na seção
- **Medição de visitas**: só em `www.lecabe.com.br` e só depois do aceite. O endereço enviado leva apenas os parâmetros `utm_` (`src/utils/measuredAddress.ts`), e os da chegada continuam valendo quando o aceite vem em outra página (`src/plugins/pageViews.ts`). A tag do Google conta sozinha a página onde é carregada; o código conta só as trocas de página
- **Conferência da medição**: `npm run test:analytics`, sem rede
- **Conferência**: `npm run test:pages`, que também roda no fim do build

### Guias (páginas para uma busca específica)
- **Texto**: um arquivo por guia em `src/data/guides/`, no formato de `src/types/guide.ts`; endereço, título e descrição ficam em `src/data/guides/index.ts`
- **Aparência**: `src/components/guides/`, com as peças da página inicial
- **Guia novo**: o texto, uma view em `src/views/guides/` e uma rota; o HTML e o sitemap saem no build

### Páginas de texto
- **Texto**: um arquivo por página em `src/data/texts/`, no formato de `src/types/textPage.ts`; endereço, título e descrição ficam em `src/data/texts/index.ts`
- **Aparência**: `src/components/text/`, com o cabeçalho e o rodapé da página inicial
- **Acessibilidade** (`/acessibilidade`): conte só o que foi testado e atualize a data quando testar de novo

### Consentimento de cookies
- **Aviso**: `src/components/AnalyticsConsent.vue`, com Aceitar e Recusar iguais; os dois rodapés têm "Preferências de cookies" para mudar a escolha
- **Recusa**: para o envio ao Google Analytics e apaga os cookies `_ga` (`src/plugins/analyticsCookies.ts`)

### Funcionalidades
- **ServiceCard**: Card com máscara de puzzle piece e border gradient no hover
- **ContactForm**: Formulário com validação e seleção de idioma
- **Scroll Animations**: Animações ao rolar a página
- **Dark Mode**: Alternância suave entre temas

## 🔧 Configuração

- **Vite**: Alias `@` para `src/`, otimizações de build
- **TypeScript**: Strict mode, path mapping
- **Tailwind CSS**: Cores da marca, fontes customizadas, animações
- **Dark Mode**: Class-based com persistência em localStorage
- **i18n**: Suporte a PT, EN e FR com detecção de idioma
- **ESLint**: Vue 3 + TypeScript
- **Prettier**: Formatação consistente

## 🌐 Idiomas Disponíveis

- 🇧🇷 Português (padrão)
- 🇺🇸 English
- 🇫🇷 Français

Altere o idioma usando o switcher no header ou defina manualmente via `localStorage.setItem('locale', 'pt|en|fr')`

## 🌓 Dark Mode

O tema é detectado automaticamente das preferências do sistema, mas pode ser alternado manualmente pelo usuário. A preferência é salva em `localStorage`.

## 📊 Performance

- **Build Size**: ~216 KB JS (gzipped: ~75 KB)
- **CSS Size**: ~28 KB (gzipped: ~5.4 KB)
- **Build Time**: ~2.5s
- **Fonts**: Preload para Axiforma Regular e Bold

## 🤝 Contribuindo

1. Não faça push direto para branches: `main`, `master`, `prod`, `production`, `homolog`, `stage`
2. Siga os princípios Object Calisthenics
3. Sempre adicione comentários nos métodos de serviço
4. Aplique princípios S.O.L.I.D
5. Mantenha a identidade visual da marca

Consulte `CONTRIBUTING.md` para mais detalhes.

## 📚 Documentação Adicional

- `IMPLEMENTATION_NOTES.md` - Notas de implementação e features
- `CONTRIBUTING.md` - Guia detalhado de contribuição
- `PROJECT_STRUCTURE.md` - Estrutura detalhada do projeto
- `QUICKSTART.md` - Guia de início rápido

## 📄 Licença

ISC © 2024 Lecabe. Todos os direitos reservados.

# LecabeLanding
