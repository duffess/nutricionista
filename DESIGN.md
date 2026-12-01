# DESIGN.md · Clara Mota Nutrição (site conceito)

Nutricionista de consultório. Público: quem já tentou dieta da moda e quer comer bem sem sofrimento.

## Direção: comida de verdade, com leveza
Fundo creme, comida real como protagonista, serifa com uma palavra em itálico na cor. A ideia do rótulo continua, discreta: cartão "Informação da consulta", tabela da consulta, "Contém / Não contém" e "Modo de preparo".
Referências de princípio: Ana Carolina Cardoso e Ana Luiza Marques (creme, serifa, foto real, cartões suaves).

## Cor
| Token | Valor | Uso |
|---|---|---|
| `--creme` | `#F6F1E7` | Fundo |
| `--papel` | `#FFFDF8` | Seções alternadas, cartões |
| `--salvia` | `#E3E7D3` | "Contém", selo do hero, cartão 2 |
| `--beterraba` | `#8C2F52` | Única cor forte: botões, itálicos, barras, cartão 3 |
| `--beterraba-clara` | `#F3DFE5` | "Não contém" |
| `--tinta` | `#2A2420` | Texto |
| `--escuro` | `#241D1A` | Reserva (texto escuro em fundos claros) |

### Fundos da feira (um por seção)
| Seção | Token | Valor |
|---|---|---|
| Topo | `--pessego` | `#F9E0CC` |
| Tabela da consulta | `--rosa` | `#F6D9E1` |
| Contém / feira | `--folha` | `#DDE8C8` |
| Feira / modo de preparo | `--manteiga` | `#F8EBC2` |
| Indicado para | `--creme` | `#F6F1E7` |
| Quem é a Clara | `--lavanda` | `#E6E0F0` |
| Fecho | `--beterraba` | `#8C2F52` (botão creme) |
| Rodapé | — | `#5A1C34` |

A foto da feira fica metade sobre o verde-folha e metade sobre o amarelo-manteiga, costurando as duas seções.

## Tipo
- **Títulos:** DM Serif Display, com itálico na palavra de destaque.
- **Texto:** DM Sans (variável), base 18 px. Números da tabela em `tabular-nums`.
- Fontes locais (`@fontsource`), `font-display: swap`.

## Forma
- Raio 28 px em fotos, cartões e blocos; botões em pílula.
- Filetes de 1 px; sombras longas e suaves.
- Alvos de toque: mínimo 44 px; botões principais 56 px; barra do WhatsApp 64 px.

## Fotos
Unsplash (ver `CREDITOS.md`): tigela de arroz, feijão e frango no hero; feira de legumes; prato com temperos no modo de preparo.

## Movimento
- Uma curva: `cubic-bezier(.16,1,.3,1)`. Durações: 0,3 s (toque) e 0,8 s (entrada).
- **Entrada do hero:** linhas do título sobem; foto aparece com leve escala; o cartão da consulta sobe por último. CSS puro.
- **Prato que se monta (logo depois do topo):** cena presa por ~3,8 telas. O prato vazio recebe feijão, arroz, salada e proteína, um por vez: cada um cai de cima um pouco maior e girado (escala 1,35, 120 px, 18°) e assenta com mola (`back.out(1.6)`). No computador, cada alimento acende o seu cartão com um fio; no celular, um cartão por vez embaixo do prato. No fim o prato recua e aparece "Montar o meu prato com a Clara" (WhatsApp). Arte: `src/assets/prato/` (prato-vazio, feijao, arroz, salada, frango); sem ela, fotos do Unsplash recortadas.
- **Momento marcante 2:** tabela da consulta. Com a rolagem, as barras enchem e os números contam até 100 %; "Dieta da moda" e "Culpa" ficam em 0 % e são riscadas (GSAP ScrollTrigger, scrub).
- **Modo de preparo:** cartões presos que se empilham (branco, sálvia, beterraba); o de baixo encolhe quando o próximo chega.
- `prefers-reduced-motion`: sem animação, tabela já cheia.

## Conversão
- Botões de WhatsApp com mensagem pronta; os selos de "Indicado para" mandam a mensagem com o foco da pessoa.
- Barra fixa no celular, botão flutuante no computador.
