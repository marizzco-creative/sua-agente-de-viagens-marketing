# Design system

- Data: 2026-11-09, revisado em 2026-11-14
- Fonte: manual em slides com a paleta v6 aprovada por Lucas Venazzi em 2026-11-14; logo nova do kit `03_marca/logos/kit/`; fontes [decisão D-033]; site [decisão D-037]
- Status: versão 5, a versão 4 da [decisão D-043] recolorida para a paleta v6. Segue o manual aprovado [decisões D-043 e D-045]
- Publicado: https://claude.ai/artifact/W8ndwuYLU3cBLmnWmiJ7nK, versão 43
- Versão 1, só histórico: https://claude.ai/artifact/Lnh28ZxpUs59sJdqM6yj8s, publicada por outra conta e sem acesso a partir da conta da equipe

## Resumo em 5 linhas

1. A caixa de peças da marca para o Claude Design criar artes sem sair do padrão [decisão D-004].
2. Tem 11 cores com notas de contraste, Instrument Sans e Instrument Serif, espaçamentos, cantos, 11 logos da logo nova e 6 fotos do ensaio da Gaby.
3. Peças: PostCapa, PostLista, Story, Botao, Rotulo e TopoSite, mais a capa do sistema.
4. A pasta `sistema/project/` é a cópia do que foi publicado; os nomes seguem o formato do Claude, não a regra de nomes do repositório.
5. Para mudar, edite a cópia em `sistema/project/` e publique de novo no mesmo link.

## Arquivos

| Arquivo | O que tem |
|---|---|
| `instrucoes-claude-design.md` | Como a Gaby usa o design system no Claude Design |
| `sistema/project/README.md` | Regras da marca para quem cria as artes |
| `sistema/project/tokens.json` | Cores, fontes, espaçamentos e cantos |
| `sistema/project/components/` | As seis peças prontas e a capa, cada uma com regras e prévia |
| `sistema/project/assets/Logos/README.md` | Uso das 11 logos: horizontal, vertical e ícone em azul, areia e branco, e o ícone em azul claro e verde. Os arquivos são os de `03_marca/logos/kit/`, enviados ao link publicado. A logo rosa ficou de fora |
| `sistema/project/assets/Fotos/README.md` | Seis fotos do ensaio da Gaby, de `03_marca/ensaio-gaby/`, no lugar das quatro fotos de IA da versão 4 |
| `sistema/project/design-system.json` | Índice do sistema publicado |

## Paleta v6 no sistema

| Token | Cor | Papel |
|---|---|---|
| `azul` | #1E3250 | Azul passaporte, principal, 30% |
| `areia` | #EDE6D9 | Base, 30% |
| `azul-claro` | #C8DCD8 | Apoio, 20%, fundos suaves |
| `verde` | #E3E2AC | Verde pastel, apoio, 12%, destaque sobre o azul |
| `rosa` | #E4C3DD | Só detalhe, 8%: botão pequeno e etiqueta |
| `azul-escuro` | #14233A | Fundo profundo e véu de foto |
| `texto-suave` | #4A5A70 | Legenda |
| `linha` | #D8CFC0 | Borda e divisória |
| `areia-clara` | #F7F3EC | Fundo do site e cartões |
| `branco` | #FFFFFF | Texto e botão sobre foto ou azul |
| `whatsapp` | #178747 | Só o botão do WhatsApp |

Saíram por completo: marinho, salmão, pistache e bordô da versão 4.

## Contraste medido em 2026-11-14 `[observado]`

| Par | Contraste | Regra |
|---|---|---|
| Azul sobre areia | 10,4 | Livre |
| Azul sobre azul claro | 9,0 | Livre |
| Azul sobre verde | 9,7 | Livre |
| Azul sobre rosa | 8,1 | Livre, só em detalhe |
| Verde ou azul claro sobre azul | 9,7 e 9,0 | Livre |
| Texto suave sobre areia | 5,7 | Livre |
| Branco sobre o verde do WhatsApp | 4,6 | Livre |
| Verde, azul claro ou rosa sobre areia | 1,1 a 1,3 | Proibido |
