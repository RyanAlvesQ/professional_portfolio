# CLAUDE.md — Portfólio Pessoal (Desenvolvedor)

Este arquivo orienta o Claude (e qualquer colaborador) sobre a arquitetura, os princípios de UX/UI e as convenções deste projeto. Leia-o integralmente antes de gerar ou alterar qualquer código.

---

## 1. Visão geral do projeto

Portfólio pessoal de desenvolvedor, bilíngue (pt-BR / en), publicado na **Vercel**.

**Requisitos funcionais obrigatórios:**
1. Seção de **Projetos** (cards com título, descrição, stack e links para repositório/demo).
2. Botão de **Contato** (CTA primário).
3. Botão de **Download do Currículo** — deve baixar o PDF correspondente ao idioma ativo:
   - `public/cv/cv-pt.pdf` quando o idioma for português
   - `public/cv/cv-en.pdf` quando o idioma for inglês
   - *(Os arquivos PDF serão fornecidos posteriormente. Enquanto não existirem, o botão deve apontar para o caminho correto e nunca quebrar o build.)*
4. **Seletor de idioma** pt-BR ⇄ en visível no header, persistindo a escolha do usuário.

---

## 2. Stack

| Camada | Escolha | Justificativa |
|---|---|---|
| Framework | **Next.js 14+ (App Router)** | Integração nativa com a Vercel, SSG por padrão, roteamento por locale |
| Linguagem | **TypeScript (strict)** | Tipagem completa; `any` é proibido |
| Estilos | **Tailwind CSS** | Design tokens via config, consistência |
| i18n | **next-intl** | Roteamento `/[locale]/`, mensagens em JSON, tipagem das chaves |
| Ícones | **Lucide React** | Set único e consistente (nunca emojis como ícones) |
| Fontes | **next/font** (Google Fonts self-hosted) | Zero layout shift, performance |
| Deploy | **Vercel** | `git push` → deploy; previews por PR |

Sem backend e sem banco de dados: os dados de projetos vivem em arquivos tipados (`content/projects.ts`). Formulário de contato, se existir, usa `mailto:` ou um serviço externo (ex.: Formspree) — decidir depois; por ora o botão de contato pode abrir e-mail ou rolar até a seção de contato.

---

## 3. Estrutura de pastas

Imports fluem **para baixo**: `features/` pode importar de `shared/`; `shared/` nunca importa de `features/`. Features não importam umas das outras.

```
portfolio/
├── public/
│   └── cv/
│       ├── cv-pt.pdf              # fornecido posteriormente
│       └── cv-en.pdf              # fornecido posteriormente
├── messages/                      # traduções (uma fonte de verdade por idioma)
│   ├── pt.json
│   └── en.json
├── src/
│   ├── app/
│   │   └── [locale]/              # roteamento por idioma (/pt, /en)
│   │       ├── layout.tsx         # html lang dinâmico, fontes, provider i18n
│   │       └── page.tsx           # one-page: Hero, Projetos, Sobre, Contato
│   ├── features/
│   │   ├── hero/
│   │   │   └── components/
│   │   │       ├── Hero.tsx
│   │   │       └── DownloadCvButton.tsx   # resolve o PDF pelo locale ativo
│   │   ├── projects/
│   │   │   ├── components/
│   │   │   │   ├── ProjectsSection.tsx
│   │   │   │   └── ProjectCard.tsx
│   │   │   └── types/
│   │   │       └── project.ts     # interface Project
│   │   └── contact/
│   │       └── components/
│   │           └── ContactSection.tsx
│   ├── shared/
│   │   ├── components/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── LanguageSwitcher.tsx
│   │   │   └── ui/                # Button, SectionTitle, Badge...
│   │   ├── config/
│   │   │   └── site.ts            # nome, links sociais, e-mail, constantes
│   │   └── lib/
│   │       └── cv.ts              # getCvPath(locale): caminho do PDF por idioma
│   ├── i18n/
│   │   ├── routing.ts             # locales: ['pt', 'en'], defaultLocale: 'pt'
│   │   └── request.ts             # config do next-intl
│   └── middleware.ts              # negociação/redirect de locale
├── content/
│   └── projects.ts                # dados dos projetos (tipados, sem CMS)
├── tailwind.config.ts
├── next.config.mjs
└── CLAUDE.md
```

### Regras de arquitetura
- **Nada de magic strings**: caminhos de CV, links sociais e e-mail vivem em `shared/config/site.ts` e `shared/lib/cv.ts`.
- **Componentes de apresentação puros**: recebem dados via props; dados de projetos entram por `content/projects.ts`.
- Componentes com estado de cliente (`LanguageSwitcher`, menu mobile) marcados com `"use client"`; todo o resto é Server Component.
- Arquivo espelha o export principal: `ProjectCard.tsx` exporta `ProjectCard`.
- Funções com verbo (`getCvPath`, `formatProjectTags`), booleanos como pergunta (`isExternalLink`).

---

## 4. Internacionalização (pt ⇄ en)

- URLs por locale: `meusite.com/pt` e `meusite.com/en`. `defaultLocale: 'pt'`.
- **Todo texto visível vem de `messages/{locale}.json`** — nenhum literal de UI hardcoded em componentes. Chaves organizadas por seção: `hero.*`, `projects.*`, `contact.*`, `nav.*`.
- O `LanguageSwitcher` troca o locale **preservando a rota e a posição de scroll** quando possível, e o `<html lang>` é atualizado.
- O **currículo segue o idioma ativo**:

```ts
// src/shared/lib/cv.ts
const CV_PATHS = { pt: '/cv/cv-pt.pdf', en: '/cv/cv-en.pdf' } as const;
export type Locale = keyof typeof CV_PATHS;
export function getCvPath(locale: Locale): string {
  return CV_PATHS[locale];
}
```

- O botão de download usa `<a href={getCvPath(locale)} download>` com rótulo traduzido ("Baixar currículo" / "Download resume") e ícone de download (Lucide).
- Descrições dos projetos também são traduzidas: `content/projects.ts` guarda `description: { pt: string; en: string }`.

---

## 5. Princípios de UX/UI (obrigatórios)

### 5.1 Direção visual
- Definir **um** elemento assinatura memorável (ex.: tratamento tipográfico do nome no hero, ou uma micro-interação no card de projeto) e manter todo o resto contido e disciplinado. Boldness em um lugar só.
- Evitar os "defaults de IA": fundo creme + serifada + accent terracota; fundo quase-preto + verde-ácido; layout de jornal com hairlines. Fazer escolhas específicas para este portfólio.
- Tipografia com papéis claros: uma display face com personalidade (usada com contenção no hero e títulos) + uma face de corpo complementar. Escala tipográfica explícita no `tailwind.config.ts`.
- Paleta como tokens nomeados no Tailwind (4–6 cores): `background`, `foreground`, `muted`, `primary` (CTA), `border`. Nunca cores soltas em `className`.

### 5.2 Hierarquia e conteúdo
- O hero é uma tese: nome, o que o desenvolvedor faz, e os dois CTAs — **Contato (primário)** e **Baixar currículo (secundário)** — visíveis sem scroll.
- Cards de projeto: título, descrição de 1–2 linhas, badges de stack, links (GitHub / demo). Máximo de informação escaneável, nada decorativo.
- Copy em voz ativa e específica: "Ver código", "Baixar currículo", não "Clique aqui" ou "Submit".

### 5.3 Interação
- Todo elemento clicável tem `cursor-pointer` e feedback de hover (cor/sombra/borda — **nunca** `scale` que desloque layout).
- Transições entre 150–300ms (`transition-colors duration-200`).
- Estados de foco visíveis para navegação por teclado (`focus-visible:ring`).
- Respeitar `prefers-reduced-motion`: animações de entrada desativadas quando o usuário preferir.

### 5.4 Acessibilidade (não negociável)
- Contraste mínimo 4.5:1 para texto (corpo em `slate-900`/equivalente em light mode; nunca `gray-400` para texto de corpo).
- Todas as imagens com `alt`; links externos com `rel="noopener noreferrer"`.
- Landmarks semânticos: `header`, `main`, `section` com `aria-labelledby`, `footer`.
- O seletor de idioma é um controle acessível (botões/links com `aria-label`, não apenas bandeiras — bandeiras não representam idiomas).
- Cor nunca é o único indicador de estado.

### 5.5 Layout e responsividade
- Mobile-first. Testar em 320px, 768px, 1024px e 1440px. Zero scroll horizontal no mobile.
- Container consistente (`max-w-6xl mx-auto px-4`) em todas as seções.
- Header fixo com espaçamento adequado; conteúdo nunca escondido atrás dele (compensar altura com `scroll-margin-top` nas seções ancoradas).
- Ícones SVG (Lucide) com tamanho consistente (`w-5 h-5` / `w-6 h-6`), viewBox 24×24.

### 5.6 Performance (Vercel)
- Página estática (SSG) — sem `fetch` em runtime para conteúdo do portfólio.
- Imagens via `next/image` com dimensões explícitas.
- Fontes via `next/font` (sem FOUT/CLS).
- Meta: Lighthouse ≥ 95 em Performance, Accessibility, Best Practices e SEO.

### 5.7 SEO e metadados
- `generateMetadata` por locale: title, description, Open Graph e `alternates.languages` (hreflang pt/en).
- `sitemap.ts` e `robots.ts` no App Router.

---

## 6. Convenções de código

- TypeScript `strict: true`; proibido `any`.
- ESLint + Prettier configurados; código sem imports mortos nem blocos comentados.
- Commits em inglês, imperativos: `feat: add language switcher`, `fix: cv path for en locale`.
- Componentes pequenos e com responsabilidade única; se a descrição precisar de "e", dividir.
- Constantes nomeadas para qualquer literal reutilizado (`NAV_LINKS`, `SOCIAL_LINKS`, `CV_PATHS`).

---

## 7. Checklist antes de qualquer entrega

- [ ] Todos os textos visíveis vêm de `messages/pt.json` e `messages/en.json` (paridade de chaves entre os dois)
- [ ] Troca de idioma funciona e o botão de currículo baixa o PDF correto do idioma ativo
- [ ] Botão de contato e botão de currículo presentes e funcionais no hero
- [ ] Seção de projetos renderiza a partir de `content/projects.ts` sem dados hardcoded no componente
- [ ] Hover sem layout shift; `cursor-pointer` em tudo que é clicável
- [ ] Foco visível por teclado; contraste ≥ 4.5:1; `alt` em todas as imagens
- [ ] Responsivo em 320 / 768 / 1024 / 1440px, sem scroll horizontal
- [ ] `prefers-reduced-motion` respeitado
- [ ] `npm run build` passa sem erros/warnings de tipo
- [ ] Nenhum emoji usado como ícone; apenas Lucide

---

## 8. Deploy na Vercel

1. Repositório no GitHub → importar na Vercel (framework detectado: Next.js).
2. Sem variáveis de ambiente necessárias na fase inicial.
3. Cada PR gera um preview deploy; `main` é produção.
4. Após adicionar os PDFs do currículo em `public/cv/`, verificar os dois downloads em produção (`/pt` e `/en`).
