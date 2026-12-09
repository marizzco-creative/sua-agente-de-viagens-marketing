# Retomada da próxima conversa

- Data: 2026-12-09
- Fonte: sessão de teste do conector e da skill Gestão do App, rodada 50
- Status: ativo, substituir a cada fim de leva

## Resumo em 5 linhas

1. [observado] Site e painel no ar com https em suaagentedeviagens.com.br e painel.suaagentedeviagens.com.br/admin.
2. [observado] O conector foi testado em produção pela conta de Lucas, com o nome Sua Agente de Viagens - MCP App Manager [decisão D-095].
3. [observado] Guia de tom de voz pronto em `02_estrategia/tom-de-voz.md`; skill Gestão do App pronta em `claude/skills/gestao-do-app/` e instalada no Claude de Lucas.
4. [observado] Noronha e Ushuaia do site agora são os pacotes 29 e 30, criados pelo orçamento; os antigos 21 e 22 estão Inativos.
5. [decisão D-094] Próximas skills: Conteúdo Social, depois Design com os templates de post. Vendas só depois da validação com a Gaby.

## Próxima conversa: skills Conteúdo Social e Design

- Ler `claude/proposta-de-skills.md`, `02_estrategia/tom-de-voz.md` e a skill pronta `claude/skills/gestao-do-app/SKILL.md` como modelo de formato.
- Conteúdo Social: base em `02_estrategia/arquitetura-de-marca.md`, `05_conteudo/estrategia-90-dias/` e `06_instagram/`. Não publica nem agenda [decisão D-071].
- Design: base em `03_marca/` e `04_design-system/`. Os templates de post nascem dela [decisão D-093]; as artes saem no Claude Design.
- [observado em 09/12] A skill vale para a conta inteira, não por projeto. O tom de voz entra dentro do zip de cada skill pelo `claude/skills/empacotar.py`; a fonte única segue em `02_estrategia/`.
- Para instalar: `python claude/skills/empacotar.py NOME`, depois Personalizar > Skills > Adicionar > Enviar skill no Claude. Os zips ficam em `claude/skills/_zips/`, fora do Git.

## Onde está cada coisa

| O quê | Onde |
|---|---|
| Código do site, do painel e do leitor | `Desktop/sua-agente-de-viagens-apps/`, último commit 11eaae1 |
| Skills da Gaby | `claude/skills/`, neste repositório |
| Decisões numeradas | `decisoes.md`, próxima livre D-096 |
| Diário da sessão | `_projeto/rodadas/2026-12-09_rodada-50.md` |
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
| Git do marketing | Commit local da rodada 50; envio ao GitHub quando Lucas pedir |

## Cuidados que economizam tempo

- [observado] A VPS não é cópia do Git: para atualizar, envie os arquivos por `scp` com a chave `~/.ssh/gaby_vps`, guarde cópia em `/opt/gaby-copias/` e remonte o serviço com `docker compose up -d --build` em `/opt/gaby/infra`.
- [observado] Atualizar pelo orçamento guarda nome do hotel e títulos de serviço já escritos; para trocar, peça ao Claude ou ajuste no painel.
- [observado] No painel, a letra mínima é 13 e o texto digitado é 14 [decisão D-081]. Os cantos seguem 4, 8, 16 e 20 [decisão D-080].
