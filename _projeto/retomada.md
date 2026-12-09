# Retomada da próxima conversa

- Data: 2026-12-09
- Fonte: sessão das skills Conteúdo Social e Design, rodada 51
- Status: ativo, substituir a cada fim de leva

## Resumo em 5 linhas

1. [observado] Site e painel no ar com https em suaagentedeviagens.com.br e painel.suaagentedeviagens.com.br/admin.
2. [observado] Skill Gestão do App instalada e testada no Claude de Lucas, com o conector Sua Agente de Viagens - MCP App Manager [decisão D-095].
3. [observado] Skills Conteúdo Social e Design escritas e empacotadas em `claude/skills/_zips/`; falta Lucas instalar e testar [decisão D-096].
4. [decisão D-096] Dez templates de post definidos dentro da skill Design; falta desenhar cada um no Claude Design.
5. [decisão D-094] Vendas só depois da validação com a Gaby.

## Próxima conversa: teste das skills e desenho dos templates

- Ver o resultado do teste de Lucas com as duas skills e corrigir o que ele apontar, como na rodada 50.
- [hipótese] Conferir se a skill Design abre dentro do Claude Design ou só no chat.
- Desenhar os 10 templates com a skill Design. Decidir se viram peças novas no design system publicado, https://claude.ai/artifact/W8ndwuYLU3cBLmnWmiJ7nK, ou ficam só no Claude Design.
- [recomendação] Tirar do design system publicado as fotos da Magnific do grupo Viagens e a frase "Você só aproveita, o resto é comigo" dos exemplos [decisão D-096].
- Depois: projetos Pacotes e site, Conteúdo e Design na conta da Gaby, usuário e chave dela no painel e a validação.
- Para empacotar: `python claude/skills/empacotar.py NOME`. Arquivos extras de cada skill ficam na lista EXTRAS do script.

## Onde está cada coisa

| O quê | Onde |
|---|---|
| Código do site, do painel e do leitor | `Desktop/sua-agente-de-viagens-apps/`, último commit 11eaae1 |
| Skills da Gaby | `claude/skills/`, neste repositório |
| Decisões numeradas | `decisoes.md`, próxima livre D-097 |
| Diário da sessão | `_projeto/rodadas/2026-12-09_rodada-51.md` |
| Plano e etapas | `_projeto/plano.md` |

## Pendências

| Item | Situação |
|---|---|
| Pacote 30, Ushuaia | Responder sim à atualização pelo orçamento no Claude, para trocar Aerolineas e Hospedagem e café da manhã |
| Pacotes antigos 21 e 22 | Inativos; excluir no painel depois de alguns dias |
| Trava de publicar | Provada no local; em produção o Claude recusou antes de chamar o painel |
| Endereço do painel | Sem /admin mostra erro 404; recomendação de levar para o /admin |
| Gaby | Usuário e chave dela no painel de produção antes da validação [decisão D-092] |
| Cópia fora da VPS | Cloudflare R2 segue em aberto |
| Git do marketing | Commits locais das rodadas 50 e 51; envio ao GitHub quando Lucas pedir |

## Cuidados que economizam tempo

- [observado] A VPS não é cópia do Git: para atualizar, envie os arquivos por `scp` com a chave `~/.ssh/gaby_vps`, guarde cópia em `/opt/gaby-copias/` e remonte o serviço com `docker compose up -d --build` em `/opt/gaby/infra`.
- [observado] Atualizar pelo orçamento guarda nome do hotel e títulos de serviço já escritos; para trocar, peça ao Claude ou ajuste no painel.
- [observado] No painel, a letra mínima é 13 e o texto digitado é 14 [decisão D-081]. Os cantos seguem 4, 8, 16 e 20 [decisão D-080].
