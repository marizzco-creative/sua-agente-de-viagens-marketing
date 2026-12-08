# 03 · Cores

- Data: 2026-11-21, revisado em 2026-12-08
- Fonte: manual em slides publicado, capítulo 03 [decisão D-045]; papéis novos das cores [decisão D-072]
- Status: `[decisão D-072]` direção aprovada por Lucas Venazzi em 2026-12-08; as cinco cores seguem as aprovadas com a Gaby [decisão D-045]

## Resumo em 5 linhas

1. As mesmas cinco cores: azul passaporte, areia, azul claro, verde pastel e rosa. Mudou o papel de cada uma.
2. O verde pastel passa a ser a cor de destaque, no lugar do azul claro.
3. O azul claro vira só apoio, em pouco espaço.
4. O rosa ganha toques maiores: selo, etiqueta de tipo de viagem, marcadores e até uma faixa inteira por página.
5. Verde, azul claro e rosa nunca vão como texto sobre areia ou areia clara.

## Paleta

| Cor | Hex | RGB | Papel |
|---|---|---|---|
| Azul passaporte | `#1E3250` | 30 50 80 | A cor da logo; também título e texto sobre fundo claro |
| Areia | `#EDE6D9` | 237 230 217 | Card pastel quente e peça impressa |
| Verde pastel | `#E3E2AC` | 227 226 172 | Destaque: palavra do título sobre o escuro, painel e botão claro sobre o escuro |
| Rosa | `#E4C3DD` | 228 195 221 | Toque: selo, etiqueta de tipo de viagem, marcador e uma faixa por página |
| Azul claro | `#C8DCD8` | 200 220 216 | Só apoio, em pouco espaço |

Tons de apoio: azul escuro `#14233A`, areia clara `#F7F3EC`, texto suave `#4A5A70` e linha `#D8CFC0`.

## Proporção de referência `[decisão D-072]`

| Cor | Proporção |
|---|---|
| Areia clara `#F7F3EC` | 52% |
| Azul escuro `#14233A` | 24% |
| Verde pastel `#E3E2AC` | 14% |
| Areia `#EDE6D9` | 6% |
| Rosa `#E4C3DD` | 4% |

Antes da D-072, a proporção era azul passaporte 30, areia 30, azul claro 20, verde 12 e rosa 8.

## Combinações de fundo e texto

| Fundo | Texto |
|---|---|
| Areia clara ou areia | Azul escuro ou azul passaporte |
| Azul escuro ou azul passaporte | Areia clara, branco ou verde pastel |
| Verde pastel | Azul escuro ou azul passaporte |
| Rosa | Azul escuro ou azul passaporte |
| Azul claro | Azul escuro ou azul passaporte |

Proibido `[observado]`: verde, azul claro ou rosa como texto sobre areia ou areia clara, com contraste de 1,1 a 1,4.

## Degradês

| Nome | Cores |
|---|---|
| Poente | Rosa e areia |
| Anúbia | Azul passaporte, do escuro ao claro |

## Formas orgânicas

Formas soltas, com grão de impressão, uma cor por forma: seixo, dois seixos, fita, curvas de nível, onda, mancha, folha, ilhas, dunas e eclipse. Curvas de nível, ilhas e rio lembram mapa e viagem. Arquivos em `03_marca/formas/`.

## No site

- Visual neutro, uma cor por vista [decisão D-037].
- Botão principal em azul escuro; verde pastel ou branco como botão claro sobre o escuro; verde do WhatsApp só para conversar [decisão D-072].
- Os valores e as escalas ficam em `apps/site/src/app/globals.css`, no repositório `sua-agente-de-viagens-apps`.
