# Guia de Organização de Imagens — Dra. Marcela Fontes

Todas as fotografias do site devem ser adicionadas dentro de `/public/images/` e ativadas em `/src/data/media.ts`. Enquanto um arquivo não estiver presente, o componente `EditorialMediaFrame` exibe automaticamente um espaço editorial limpo dentro da paleta oficial, sem erros de carregamento.

---

## 1. Fotografias da Dra. Marcela (`/public/images/doctor/`)

| Chave em `media.ts` | Caminho ativo | Proporção recomendada | Uso no site |
| :--- | :--- | :--- | :--- |
| `doctorHero` | `/images/doctor/hero-dra-marcela-v2.webp` | `4:5` (vertical) | **Ativa** — Retrato em blazer preto olhando à esquerda (Hero). |
| `doctorAboutHome` | `/images/doctor/atendimento-dra-marcela.webp` | `2:3` (vertical) | **Ativa** - Retrato em atendimento avaliando frascos (Home). |
| `doctorAboutPage` | `/images/doctor/atendimento-dra-marcela.webp` | `4:5` (vertical) | **Ativa** — Retrato avaliando frascos em consultório (Quem Somos). |

## 2. Procedimentos (`/public/images/procedures/`)

| Chave em `media.ts` | Caminho esperado / ativo | Proporção recomendada | Observação |
| :--- | :--- | :--- | :--- |
| `proc-botox` | `/images/procedures/botox.webp` | `454:390` | **Ativa** — Comparativo de antes e depois de aplicação de Botox. |
| `proc-bioestimuladores` | `/images/procedures/bioestimuladores.webp` | `1:1` | **Ativa** — Comparativo de antes e depois de bioestimuladores de colágeno. |
| `proc-full-face` | `/images/procedures/full-face-feminino.webp` | `3:4` | **Ativa** — Avaliação facial para planejamento de Full Face. |
| `proc-rinomodelacao` | `/images/procedures/rinomodelacao.webp` | `3:4` | **Ativa** — Perfil facial para avaliação de rinomodelação. |
| `proc-harmonizacao-intima` | `/images/procedures/harmonizacao-intima.webp` | `4:5` | **Ativa** — Atendimento clínico reservado para harmonização íntima. |
| `proc-tratamentos-corporais` | `/images/procedures/tratamentos-corporais.webp` | `1:1` | **Ativa** — Comparativo de antes e depois de harmonização corporal. |
| `proc-depilacao-laser` | `/images/procedures/depilacao-laser.webp` | `720:1133` | **Ativa** — Comparativo de antes e depois de depilação a laser. |

## 3. Resultados Autorizados (`/public/images/results/`)

| Chave em `media.ts` | Caminho esperado | Proporção recomendada | Observação |
| :--- | :--- | :--- | :--- |
| `resultFeatured` | `/images/results/terco-superior.webp` | `4:5` | **Ativa** — Comparativo de antes e depois de contorno de mandíbula e mento. |
| `resultSecondaryA` | `/images/results/equilibrio-volume-contorno.webp` | `1:1` | **Ativa** — Comparativo de antes e depois de equilíbrio de volume e contorno facial. |
| `resultSecondaryB` | `/images/results/qualidade-pele-colageno.webp` | `1:1` | **Ativa** — Comparativo de antes e depois de qualidade de pele e colágeno. |

## 4. Consultório e Marca (`/public/images/clinic/` e `/public/images/brand/`)

| Chave em `media.ts` | Caminho esperado | Observação |
| :--- | :--- | :--- |
| `clinicSpace` | `/images/clinic/consultorio-santa-cruz-da-serra.webp` | Foto da recepção ou sala de atendimento em Santa Cruz da Serra. |
| — | `/images/brand/` | Reservado para futuros arquivos oficiais de marca (ex.: versões vetoriais/PNG). |

## Como ativar uma foto

1. Salve o arquivo otimizado (`.webp`, `.jpg`, `.jpeg` ou `.png`) na pasta correspondente dentro de `/public/images/` usando exatamente o nome listado acima (ex.: `/public/images/doctor/hero-dra-marcela-v2.webp`).
2. O componente `EditorialMediaFrame` detecta automaticamente a imagem no diretório público — **não é necessário alterar o código**.
3. Opcionalmente, você pode definir `src` e ajustar `objectPosition` (ex.: `'50% 15%'`) diretamente em `/src/data/media.ts`.

