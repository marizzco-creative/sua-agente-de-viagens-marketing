# Proposta das skills da Gaby

- Data: 2026-12-09
- Fonte: conversa com Lucas Venazzi; [decisões D-068, D-070, D-089 e D-093]
- Status: proposta, aguardando aprovação de Lucas Venazzi

## Resumo em 5 linhas

1. [recomendação] Quatro skills, uma por área de trabalho da Gaby: Gestão do App, Conteúdo Social, Design e Vendas.
2. [recomendação] As quatro skills do conector da D-089 viram guias dentro de Gestão do App, para a Gaby ver uma skill só para o site.
3. [recomendação] Vendas fica desenhada, mas só é construída depois da validação com a Gaby [decisão D-070].
4. [observado] Ainda não existe guia de tom de voz no repositório; todas as skills dependem dele, então ele vem primeiro.
5. [recomendação] Ordem: tom de voz, Gestão do App, Conteúdo Social, Design com os templates, e Vendas por último.

## As quatro skills

| Skill | Nome que Lucas usou | Objetivo | Status |
|---|---|---|---|
| Gestão do App | App Manager | A Gaby cuida do site e do painel conversando com o Claude | Primeira a construir |
| Conteúdo Social | Social Content | Planejar e escrever o Instagram dos dois perfis | Segunda |
| Design | Design | Fazer as artes do Instagram dentro do design system | Terceira, junto com os templates [decisão D-093] |
| Vendas | Sales | Atender e fechar viagens no WhatsApp | Depois da validação [decisão D-070] |

## Resumo de cada uma [recomendação]

### Gestão do App

- Quando usar: link da Orinter, pedido de pacote, artigo, troca de texto do site, ordem da vitrine ou números de visita.
- O que ensina: o que o Claude pode e não pode fazer no painel, e responder sempre com o link do painel e do site.
- Guias dentro dela: Pacote da Orinter, Artigo do blog, Textos do site e Estatísticas.
- Base: conector do app, em `sua-agente-de-viagens-apps/especificacoes/conector-do-app/`, e Noronha como modelo [decisão D-088].

### Conteúdo Social

- Quando usar: ideia de post, legenda, roteiro de reels ou stories, planejamento do dia, da semana ou do mês.
- O que ensina: o papel de cada perfil, @suaagentedeviagens e @gabymochi, a linha editorial de 90 dias e as regras de texto da marca.
- Não publica nem agenda; o agendamento fica no aplicativo da conta Meta da Gaby [decisão D-071].
- Base: `02_estrategia/arquitetura-de-marca.md`, `05_conteudo/estrategia-90-dias/` e `06_instagram/`.

### Design

- Quando usar: arte de post, carrossel, capa de reels ou de destaque.
- O que ensina: escolher o template, usar só as cores, fontes e espaçamentos aprovados e só as fotos permitidas.
- As artes saem no Claude Design, como já definido para o projeto. Os templates de post nascem desta skill [decisão D-093].
- Base: `03_marca/` e `04_design-system/`.

### Vendas

- Quando usar: resposta a cliente no WhatsApp, perguntas para montar a viagem, envio de pacote, dúvida sobre preço, retomar contato.
- O que ensina: primeira resposta, roteiro de perguntas, como apresentar o pacote do site e como responder objeções, sem prometer o que a Gaby não faz.
- [observado] Ainda não há material comercial no repositório de marketing; ele precisa ser escrito antes da skill.

## Projetos no Claude da Gaby

| Projeto | Skill principal | Arquivos de conhecimento |
|---|---|---|
| Pacotes e site | Gestão do App | Tom de voz, serviços e escopo, modelo de Noronha |
| Conteúdo | Conteúdo Social | Tom de voz, arquitetura de marca, estratégia de 90 dias, diagnóstico dos perfis |
| Design | Design | Manual de marca e design system |
| Comercial, depois | Vendas | Tom de voz, serviços e escopo, público |

- [hipótese] No Claude, a skill fica ligada para a conta inteira, e não por projeto; o projeto dá as instruções e os arquivos. Conferir no começo da construção.

## O que vem antes

1. Teste do conector em produção com a chave de Lucas [decisão D-093].
2. Guia de tom de voz, em `02_estrategia/tom-de-voz.md`.
