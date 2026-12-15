# Retomada da próxima conversa

- Data: 2026-12-13
- Fonte: fotos da página inicial no painel, rodada 54
- Status: ativo, substituir a cada fim de leva

## Resumo em 5 linhas

1. [observado] Site e painel no ar com https em suaagentedeviagens.com.br e painel.suaagentedeviagens.com.br/admin.
2. [observado] Skill Gestão do App instalada e testada no Claude de Lucas, com o conector Sua Agente de Viagens - MCP App Manager [decisão D-095].
3. [observado] Skills Conteúdo Social e Design escritas e empacotadas em `claude/skills/_zips/`; falta Lucas instalar e testar [decisão D-096].
4. [decisão D-097] Templates 1 a 4 e 8 publicados como peças do design system, versão 53; faltam 5, 6, 7, 9 e 10.
5. [decisão D-094] Vendas só depois da validação com a Gaby.

## Próxima conversa: teste das skills e desenho dos templates

- Ver o resultado do teste de Lucas com as duas skills e corrigir o que ele apontar, como na rodada 50.
- [hipótese] Conferir se a skill Design abre dentro do Claude Design ou só no chat.
- Receber a aprovação da leva 1 e fazer a leva 2 no design system publicado, https://claude.ai/artifact/W8ndwuYLU3cBLmnWmiJ7nK, com os templates 5, 6, 7, 9 e 10 [decisão D-097].
- Depois: projetos Pacotes e site, Conteúdo e Design na conta da Gaby, usuário e chave dela no painel e a validação.
- Para empacotar: `python claude/skills/empacotar.py NOME`. Arquivos extras de cada skill ficam na lista EXTRAS do script.

## Onde está cada coisa

| O quê | Onde |
|---|---|
| Código do site, do painel e do leitor | `Desktop/sua-agente-de-viagens-apps/`, último commit ef14c70, igual ao GitHub e à VPS desde 14/12 |
| Skills da Gaby | `claude/skills/`, neste repositório |
| Decisões numeradas | `decisoes.md`, próxima livre D-100 |
| Diário da sessão | `_projeto/rodadas/2026-12-13_rodada-54.md` |
| Plano e etapas | `_projeto/plano.md` |

## Pendências

| Item | Situação |
|---|---|
| Ao retomar no computador | Desde 14/12 a Bruna também trabalha no projeto e sobe na VPS. Antes de mexer, buscar o GitHub. Dependências apagadas: rodar `pnpm install` no repositório do app. Docker da Gaby desligado e imagem do leitor apagada: `docker compose up -d` em `infra/` remonta o leitor e religa o banco local, que manteve os dados |
| Roteiro dia a dia | No ar desde 11/12, em acordeão, versão 88db223 [decisão D-098]. Egito e Grécia não existem em produção. Em 13/12 Lucas decidiu que a Gaby cria os dois pelo Claude dela, com os links dos orçamentos 14472084 e 14472094. Os outros pacotes da Orinter só ganham roteiro quando a Gaby reenviar o link e pedir para atualizar |
| Fotos da página inicial | Foto das boas-vindas e foto do fim da página trocam no painel, em Perfil da Gaby, aba Fotos, desde 13/12, versão 112c22f [decisão D-099]. Falta a Gaby escolher a foto editada. Vídeo da abertura e imagem de compartilhamento continuam fixos |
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
