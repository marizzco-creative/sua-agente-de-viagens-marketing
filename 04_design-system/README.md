# Design system

- Data: 2026-11-09, revisado em 2026-12-08
- Fonte: manual em slides; logo do kit `03_marca/logos/kit/`; direção visual da proposta 3 [decisão D-072]; site [decisão D-037]
- Status: versão 7: a versão 5 atualizada para a D-072, com Inter Tight no lugar da Instrument Sans e da Instrument Serif, verde pastel como destaque, rosa em toques maiores e fotos de viagem, e depois para a escala de cantos da D-074 [decisões D-045, D-072 e D-074]
- Publicado: https://claude.ai/artifact/W8ndwuYLU3cBLmnWmiJ7nK, versão 50, de 2026-12-08, id 1796716383-d611
- Versão 1, só histórico: https://claude.ai/artifact/Lnh28ZxpUs59sJdqM6yj8s, publicada por outra conta e sem acesso a partir da conta da equipe

## Resumo em 5 linhas

1. A caixa de peças da marca para o Claude Design criar artes sem sair do padrão [decisão D-004].
2. Tem 11 cores com notas de contraste, a Inter Tight como fonte única, espaçamentos, uma escala de sete cantos, 11 logos, 4 fotos de viagem e 6 fotos do ensaio da Gaby [decisões D-072 e D-074].
3. Peças: PostCapa, PostLista, Story, Botao, Rotulo e TopoSite, mais a capa do sistema.
4. A pasta `sistema/project/` é a cópia do que foi publicado; os nomes seguem o formato do Claude, não a regra de nomes do repositório.
5. Para mudar, edite a cópia em `sistema/project/` e publique de novo no mesmo link.

## Arquivos

| Arquivo | O que tem |
|---|---|
| `instrucoes-claude-design.md` | Como a Gaby usa o design system no Claude Design |
| `sistema/project/README.md` | Regras da marca para quem cria as artes |
| `sistema/project/tokens.json` | Cores, fonte, espaçamentos e cantos |
| `sistema/project/components/` | As seis peças prontas e a capa, cada uma com regras e prévia |
| `sistema/project/assets/Logos/README.md` | Uso das 11 logos: horizontal, vertical e ícone em azul, areia e branco, e o ícone em azul claro e verde. Os arquivos são os de `03_marca/logos/kit/`, enviados ao link publicado. A logo rosa ficou de fora |
| `sistema/project/assets/Viagens/README.md` | Quatro fotos de exemplo da direção de fotografia, geradas na Magnific, de `03_marca/fotografia-direcao/` [decisão D-072] |
| `sistema/project/assets/Fotos/README.md` | Seis fotos do ensaio da Gaby, de `03_marca/ensaio-gaby/`, para falar dela e do atendimento |
| `sistema/project/design-system.json` | Índice do sistema publicado |

## Papel das cores no sistema [decisão D-072]

| Token | Cor | Papel |
|---|---|---|
| `areia-clara` | #F7F3EC | A base, cerca de 52%: fundo do site, de cartões e da maior parte das peças |
| `azul-escuro` | #14233A | Cerca de 24%: faixas escuras, texto, botão principal e véu de foto |
| `verde` | #E3E2AC | Verde pastel, a cor de destaque, cerca de 14%: palavra do título sobre o escuro, painel e botão claro sobre o escuro |
| `areia` | #EDE6D9 | Cerca de 6%: card pastel quente, fundo de post e peça impressa |
| `rosa` | #E4C3DD | Cerca de 4%, em toques maiores: selo, etiqueta de tipo de viagem, marcadores e uma faixa por página |
| `azul` | #1E3250 | Azul passaporte, a cor da logo; também título e texto sobre fundo claro |
| `azul-claro` | #C8DCD8 | Só apoio, em pouco espaço: um card ou um detalhe |
| `texto-suave` | #4A5A70 | Legenda |
| `linha` | #D8CFC0 | Borda e divisória |
| `branco` | #FFFFFF | Texto e botão sobre foto ou fundo escuro |
| `whatsapp` | #178747 | Só o botão do WhatsApp |

Antes da D-072, o azul claro era apoio de 20% e o rosa ficava só em detalhe de 8%. As cinco cores aprovadas continuam; mudou o papel de cada uma.

## Tipografia [decisão D-072] e cantos [decisão D-074]

| Item | Regra |
|---|---|
| Fonte | Inter Tight, do Google Fonts, única fora da logo. Saíram a Instrument Sans e a Instrument Serif |
| Títulos | Peso 400, espaçamento de -0.5 px, entrelinha de 0.92 a 1.05 |
| Texto | Peso 400 |
| Peso 500 | Só botões, rótulos em caixa alta com .12em e destaques pequenos |
| Palavra de destaque | Mesma fonte; em `verde` sobre fundo escuro ou foto, na cor do texto sobre fundo claro |
| Cantos | Quanto maior o elemento, maior o canto. Botões sempre redondos [decisão D-074]. A tabela abaixo substitui os cantos da D-072 |

| Token | Valor | Onde |
|---|---|---|
| `redondo` | 999 px | Botões, etiquetas, abas, campo de busca e pílulas |
| `raio-p` | 2 px | Mosaico de fotos da Gaby |
| `raio` | 6 px | Elementos pequenos: fotos pequenas dentro do texto, miniaturas, casas do letreiro e campos |
| `raio-g` | 14 px | Todos os cartões: pacote, destino, post do blog, cartão de valor, cartão de partidas e cartões da curadoria |
| `raio-xg` | 24 px | Painéis e banners grandes, de meia tela ou mais: formulário de orçamento, painel do celular em Como funciona, chamada final com foto, e capa de post e story quando a peça tem uma caixa grande |

Ficam como estavam: `raio-0` na borda reta do post e do story e `raio-circulo` na foto de perfil e no avatar. Antes da D-074, eram 14 px só nos cartões grandes de pacote, 6 px em fotos e nos demais cartões e 2 px no mosaico; agora todo cartão vai para 14 px e entra o nível de 24 px. Os tokens `raio-card`, `raio-1`, `raio-mosaico` e `raio-pilula` saíram e viraram `raio-g`, `raio`, `raio-p` e `redondo`.

## Contraste medido em 2026-11-14 e 2026-12-08 `[observado]`

| Par | Contraste | Regra |
|---|---|---|
| Azul sobre areia | 10,4 | Livre |
| Azul sobre azul claro | 9,0 | Livre |
| Azul sobre verde | 9,7 | Livre |
| Azul sobre rosa | 8,1 | Livre |
| Verde ou azul claro sobre azul | 9,7 e 9,0 | Livre |
| Texto suave sobre areia | 5,7 | Livre |
| Azul escuro sobre areia clara | 14,3 | Livre |
| Verde ou rosa sobre azul escuro | 11,8 e 9,9 | Livre |
| Azul escuro sobre verde ou rosa | 11,8 e 9,9 | Livre |
| Branco sobre o verde do WhatsApp | 4,6 | Livre |
| Verde, azul claro ou rosa sobre areia ou areia clara | 1,1 a 1,4 | Proibido |
