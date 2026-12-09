# Retomada da próxima conversa

- Data: 2026-12-09
- Fonte: sessões de construção do conector com Lucas Venazzi
- Status: ativo, substituir a cada fim de leva

## Resumo em 5 linhas

1. [observado] O painel foi redesenhado e revisado tela a tela em 08/12 [decisões D-076 a D-081].
2. [observado] A página inicial foi reordenada e a página do pacote passou ao modelo do orçamento da Orinter [decisões D-082 e D-083]. O registro está na rodada 45.
3. [observado] Fases 1 e 2 do conector enviadas ao GitHub em 09/12. Fase 3 enviada ao GitHub em 09/12. O bastidor mora aqui [decisão D-090].
4. [decisão D-092] Especialidades e areia do site ficam como estão; templates e Instagram só depois do site; o conector é testado em produção pela conta de Lucas antes da Gaby.
5. [observado] Domínio comprado pela Gaby, com acesso de Lucas no Registro.br. VPS KVM 2 da Hostinger contratada, com Ubuntu 24.04, ainda sem configuração.

## Próxima conversa: decisões da fase 3 e fase 4 do conector

- [observado] Fase 3 pronta em 09/12: botões Criar pacote da Orinter, Guardar foto por link e Conferir pendências. Resultado em `sua-agente-de-viagens-apps/especificacoes/conector-do-app/fase-3-pacote-completo.md` e na rodada 48.
- [observado] Noronha recriado pelo conector ficou com o mesmo texto de página do modelo [decisão D-088]. Diferenças: estrelas e bagagem a mais, fotos iguais em outra ordem e descrição das fotos genérica.
- [decisão D-091] Aprovadas as três escolhas da fase 3: término até 06:00 conta o dia da saída; até 20 fotos por hotel; estrelas e bagagem da Orinter ficam no pacote.
- [recomendação] Fase 4, nesta ordem: Ver fotos, para o Claude descrever e ordenar as do hotel; ajustar hospedagem sem reescrever a lista; atualizar pacote da Orinter; depois posts, destinos, textos do site, estatísticas e as quatro skills.
- [observado] A documentação do Claude de 09/12 lista o cabeçalho Authorization entre os que todo conector pode usar, em todos os planos: a chave do painel deve funcionar no Claude da Gaby e no de Lucas sem esperar o Payload 4. Falta confirmar na prática, com a VPS no ar. [recomendação] Seguir com chave, uma por pessoa; OAuth fica para quando o Payload 4 sair estável.
- [observado] Para testar: painel na 4101, `pnpm leitor` na raiz do apps e uma chave em Configurações > Chaves do conector com os botões marcados. Testes com `pnpm --filter @gaby/painel test:conector`.

## Onde está cada coisa

| O quê | Onde |
|---|---|
| Código do site e do painel | `Desktop/sua-agente-de-viagens-apps/`, com `apps/site`, `apps/painel` e `compartilhado` |
| Decisões numeradas | `decisoes.md`, na raiz deste repositório, próxima livre D-094 |
| Diário da sessão | `_projeto/rodadas/2026-12-09_rodada-49.md`, neste repositório. As rodadas 1 a 43 ficam no repositório arquivado |
| Plano e etapas | `_projeto/plano.md`, neste repositório |
| Portas | Site 4100 e painel 4101, pelo `.claude/launch.json` da pasta `sua-agente-de-viagens`; leitor da Orinter na 4102, pelo Docker [decisão D-067] |

## Pendências para começar

| Item | Situação |
|---|---|
| Galeria de fotos do hotel | O +N fotos do mosaico ainda não abre galeria. Lucas pediu para construir |
| Git | Apps e marketing enviados ao GitHub em 09/12 pela conta `marizzco`; a fase 3 também foi enviada em 09/12. O repositório `sua-agente-de-viagens` está arquivado no GitHub e não recebe mais envios [decisão D-069] |
| Ordem até o lançamento | VPS, teste do conector pela conta de Lucas, fase 4 e galeria; depois skills e projetos da Gaby e templates com a skill de Design; então validação com a Gaby. Instagram no dia do lançamento [decisão D-093] |
| Skills da Gaby | Lucas lembra de App Manager, Social Content, Sales e uma quarta. O registrado é: projetos Pacotes e site, Conteúdo e Design, com Comercial adiado [decisão D-070], em `claude/README.md`; skills do conector Painel da Gaby, Pacote da Orinter, Post do blog e Ajuste de texto do site [decisão D-089]. Confirmar nomes e se Sales volta |
| VPS e domínio | [observado] VPS 189.12.108.175 configurada em 09/12, com tudo rodando em `/opt/gaby`; entrada pela chave `~/.ssh/gaby_vps` como root. Falta o DNS no Registro.br e ligar o porteiro com https. Detalhes na rodada 49 |

## Cuidados que economizam tempo

- [observado] Se uma mudança de estilo não aparece no painel ou no site, pare o servidor, apague a pasta `.next/dev` daquele app e suba de novo.
- [observado] Depois de mudar dados direto no banco, o site mostra a versão antiga até apagar `.next/dev` e `.next/cache` do site e reiniciar.
- [observado] Depois de mudar o leitor, remonte o contêiner com `pnpm leitor`; o painel ligado recarrega os botões novos sozinho.
- [observado] No painel, a letra mínima é 13 e o texto digitado é 14 [decisão D-081]. Os cantos seguem 4, 8, 16 e 20, com etiquetas redondas [decisão D-080].
