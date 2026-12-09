# Retomada da próxima conversa

- Data: 2026-12-09
- Fonte: sessões de construção do conector com Lucas Venazzi
- Status: ativo, substituir a cada fim de leva

## Resumo em 5 linhas

1. [observado] O painel foi redesenhado e revisado tela a tela em 08/12 [decisões D-076 a D-081].
2. [observado] A página inicial foi reordenada e a página do pacote passou ao modelo do orçamento da Orinter [decisões D-082 e D-083]. O registro está na rodada 45.
3. [observado] As quatro fases do conector estão prontas no computador de Lucas em 09/12; a fase 4 está na rodada 49. O bastidor mora aqui [decisão D-090].
4. [decisão D-092] Especialidades e areia do site ficam como estão; templates e Instagram só depois do site; o conector é testado em produção pela conta de Lucas antes da Gaby.
5. [observado] Site e painel no ar com https em suaagentedeviagens.com.br e painel.suaagentedeviagens.com.br, com a galeria e a fase 4, commit 4ebb0b5. O site segue fora das buscas até o lançamento.

## Próxima conversa: teste do conector e início das skills

- Proposta das skills em `claude/proposta-de-skills.md`: Gestão do App, Conteúdo Social, Design e Vendas, com Vendas depois da validação. Começar pela aprovação dela, depois o guia de tom de voz e a skill Gestão do App.

- [observado] Fase 4 pronta em 09/12 no computador de Lucas: Ver fotos, Ajustar hospedagem, Mover pacote, Atualizar pacote da Orinter, Criar artigo, Propor e Aplicar texto e Ler estatísticas. Resultado em `sua-agente-de-viagens-apps/especificacoes/conector-do-app/fase-4-demais-areas.md`.
- Passos: Lucas cria a chave dele no painel de produção e liga no Claude; testar com Noronha e Ushuaia [decisão D-093]. Em produção há um só usuário, Marizzco; a Gaby ganha o dela antes da validação [decisão D-092].

- [observado] Fase 3 pronta em 09/12: botões Criar pacote da Orinter, Guardar foto por link e Conferir pendências. Resultado em `sua-agente-de-viagens-apps/especificacoes/conector-do-app/fase-3-pacote-completo.md` e na rodada 48.
- [observado] Noronha recriado pelo conector ficou com o mesmo texto de página do modelo [decisão D-088]. Diferenças: estrelas e bagagem a mais, fotos iguais em outra ordem e descrição das fotos genérica.
- [decisão D-091] Aprovadas as três escolhas da fase 3: término até 06:00 conta o dia da saída; até 20 fotos por hotel; estrelas e bagagem da Orinter ficam no pacote.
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
| Git | Apps e marketing enviados ao GitHub em 09/12 pela conta `marizzco`; a fase 3 também foi enviada em 09/12. O repositório `sua-agente-de-viagens` está arquivado no GitHub e não recebe mais envios [decisão D-069] |
| Ordem até o lançamento | VPS, teste do conector pela conta de Lucas, fase 4 e galeria; depois skills e projetos da Gaby e templates com a skill de Design; então validação com a Gaby. Instagram no dia do lançamento [decisão D-093] |
| Skills da Gaby | [recomendação] Proposta em `claude/proposta-de-skills.md`, aguardando aprovação de Lucas. Antes falta o guia de tom de voz |
| VPS e domínio | [observado] Site e painel no ar com https desde 09/12, código em `/opt/gaby`; entrada pela chave `~/.ssh/gaby_vps` como root. Detalhes na rodada 49 |
| Cópia fora da VPS | Lucas pediu uma sugestão de armazenamento acessível; a recomendação é o Cloudflare R2, numa conta da Marizzco ou da Gaby |

## Cuidados que economizam tempo

- [observado] Se uma mudança de estilo não aparece no painel ou no site, pare o servidor, apague a pasta `.next/dev` daquele app e suba de novo.
- [observado] Depois de mudar dados direto no banco, o site mostra a versão antiga até apagar `.next/dev` e `.next/cache` do site e reiniciar.
- [observado] Depois de mudar o leitor, remonte o contêiner com `pnpm leitor`; o painel ligado recarrega os botões novos sozinho.
- [observado] No painel, a letra mínima é 13 e o texto digitado é 14 [decisão D-081]. Os cantos seguem 4, 8, 16 e 20, com etiquetas redondas [decisão D-080].
