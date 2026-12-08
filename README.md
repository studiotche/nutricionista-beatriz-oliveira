# Nutricionista Beatriz Oliveira — Site Institucional

Site institucional estático, responsivo e otimizado para SEO local da **Beatriz Oliveira**, nutricionista em comportamento alimentar, obesidade e emagrecimento em Sapucaia do Sul/RS, com dados estruturados (Schema.org) e conversão via WhatsApp.

Base: template Astro do Studio Tchê (mesma estrutura, classes e fontes Newsreader + DM Sans dos sites da [Lenara Limberger](https://github.com/studiotche/nutricionista-lenara-limberger), da [Talia Guimarães](https://github.com/studiotche/nutricionista-talia-guimaraes) e da [Caroline Piacheski](https://github.com/studiotche/nutricionista-caroline-piacheski)), com a paleta do logo dela ajustada à foto do hero: verde do logo e da planta (`#4E6A49`; `#3A4F37` nos blocos escuros), fundos em pêssego/blush da parede da foto (`#FCF5F1` e `#F6E6DE`) e o cobre da cadeira e do cabelo (`#9C4F2A`) nas etiquetas e detalhes, com pêssego claro (`#F2C7AE`) sobre o verde. O token `--block` define o fundo dos blocos escuros (faixa de diferenciais, Sobre, contato e rodapé).

## Stack

- [Astro](https://astro.build/) 6
- TypeScript
- CSS com design tokens (`src/styles/global.css`)
- `@astrojs/sitemap`

## Conteúdo

Todos os dados estão em `src/data/site.ts`. Fontes usadas:

- Perfil no Google ("Nutricionista Beatriz Oliveira"): endereço, telefone, horários, acessibilidade, formas de pagamento, nota 5,0 (23 avaliações), depoimentos, a foto do logo na parede e a foto dela na avaliação física.
- Página de links ([msha.ke/nutribeaollvr_](https://msha.ke/nutribeaollvr_)): apresentação, especializações, WhatsApp, e-mail e o retrato dela de jaleco.

## Logo

Recriado em vetor a partir do logo na parede do consultório: "Beatriz Oliveira" em Princess Sofia (a fonte script mais próxima da original) e "NUTRICIONISTA" em Cinzel, no verde-sálvia. Os três ícones da parede (melancia, DNA e mente) ficaram de fora. Versão verde no cabeçalho e branca no rodapé; o favicon é o "B" do logo. Se ela tiver os arquivos originais do logo, vale substituir.

## Imagens que mudam por cliente

Em `public/assets/images/`:

| Imagem | Arquivo | Tamanho | Origem |
| --- | --- | --- | --- |
| Fundo do hero (desktop e celular) | `hero-beatriz-oliveira.webp` · `hero-mobile-beatriz-oliveira.webp` | 1920×1000 · 800×850 (recorte centrado nela) | Retrato dela de jaleco no fundo pêssego, enviado pelo estúdio |
| Prévia de link (Open Graph) | `og-beatriz-oliveira.webp` | 1200×630 | Hero + logo |
| Sobre a profissional | `sobre-beatriz-oliveira.webp` | 920×1200 | Retrato dela de jaleco (página de links) |
| Consultório | `consultorio-beatriz-oliveira.webp` | 1160×760 | Logo na parede do consultório, inteiro com os ícones (Google) |
| Atendimento | `atendimento-beatriz-oliveira.webp` | 1160×760 | Ela na avaliação física, do rosto ao jaleco (Google) |
| Favicon | `favicon-beatriz-oliveira.webp` | 256×256 | "B" do logo |

## Pendências antes da publicação definitiva

- Confirmar o número do **CRN** (campo `crn`, hoje vazio: fica de fora do rodapé e do Schema).
- Confirmar o **Instagram**: o @nutribeaollvr_ linkado na página dela aparece como indisponível (campo `instagram`, hoje vazio).
- Confirmar o **WhatsApp** (o número é de DDD 84) e se ela atende também **online**.
- Fotos: se ela tiver o ensaio original em alta, vale trocar as imagens tiradas do Google.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

O deploy no GitHub Pages roda pelo workflow `.github/workflows/astro.yml` a cada push na `main`.
