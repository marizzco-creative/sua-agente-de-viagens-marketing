# Retomada da próxima conversa

- Data: 2026-12-09
- Fonte: sessões de construção do conector com Lucas Venazzi
- Status: ativo, substituir a cada fim de leva

## Resumo em 5 linhas

1. [observado] O painel foi redesenhado e revisado tela a tela em 08/12 [decisões D-076 a D-081].
2. [observado] A página inicial foi reordenada e a página do pacote passou ao modelo do orçamento da Orinter [decisões D-082 e D-083]. O registro está na rodada 45.
3. [observado] Fases 1 e 2 do conector enviadas ao GitHub em 09/12. Fase 3 pronta e commitada no computador, sem envio. O bastidor mora aqui [decisão D-090].
4. [recomendação] O título novo do topo aguarda a escolha de Lucas entre as opções abaixo.
5. [observado] O cinza neutro da D-080 ainda não foi aplicado no site, só no painel.

## Próxima conversa: decisões da fase 3 e fase 4 do conector

- [observado] Fase 3 pronta em 09/12: botões Criar pacote da Orinter, Guardar foto por link e Conferir pendências. Resultado em `sua-agente-de-viagens-apps/especificacoes/conector-do-app/fase-3-pacote-completo.md` e na rodada 48.
- [observado] Noronha recriado pelo conector ficou com o mesmo texto de página do modelo [decisão D-088]. Diferenças: estrelas e bagagem a mais, fotos iguais em outra ordem e descrição das fotos genérica.
- [recomendação] Lucas confirma três escolhas: término até 06:00 conta o dia da saída; até 20 fotos por hotel; manter estrelas e bagagem. Se aprovar, vira decisão D-091.
- [recomendação] Fase 4, nesta ordem: Ver fotos, para o Claude descrever e ordenar as do hotel; ajustar hospedagem sem reescrever a lista; atualizar pacote da Orinter; depois posts, destinos, textos do site, estatísticas e as quatro skills.
- [observado] O conector continua entrando só por chave; o login da Gaby precisa de decisão antes da VPS.
- [observado] Para testar: painel na 4101, `pnpm leitor` na raiz do apps e uma chave em Configurações > Chaves do conector com os botões marcados. Testes com `pnpm --filter @gaby/painel test:conector`.

## Onde está cada coisa

| O quê | Onde |
|---|---|
| Código do site e do painel | `Desktop/sua-agente-de-viagens-apps/`, com `apps/site`, `apps/painel` e `compartilhado` |
| Decisões numeradas | `decisoes.md`, na raiz deste repositório, próxima livre D-091 |
| Diário da sessão | `_projeto/rodadas/2026-12-09_rodada-48.md`, neste repositório. As rodadas 1 a 43 ficam no repositório arquivado |
| Plano e etapas | `_projeto/plano.md`, neste repositório |
| Portas | Site 4100 e painel 4101, pelo `.claude/launch.json` da pasta `sua-agente-de-viagens`; leitor da Orinter na 4102, pelo Docker [decisão D-067] |

## Pendências para começar

| Item | Situação |
|---|---|
| Título do topo | Aplicado no banco local: Sua viagem dos sonhos, com o final que troca. Alternativas: Viagens sob medida, com o final que troca; ou A viagem dos seus sonhos, feita do seu jeito. Lucas escolhe |
| Especialidades | Voltaram aos 4 cartões coloridos [decisão D-086]. Lucas vai pensar em outra ideia |
| Galeria de fotos do hotel | O +N fotos do mosaico ainda não abre galeria |
| Texto das boas-vindas | Proposta nova aplicada no banco local, aguarda Lucas |
| Neutro no site | Linhas e bordas do site ainda em areia. Aplicar a escala `--neutro-*` se Lucas quiser |
| Git | Apps e marketing enviados ao GitHub em 09/12 pela conta `marizzco`; a fase 3 está só commitada no computador, aguardando o pedido de envio. O repositório `sua-agente-de-viagens` está arquivado no GitHub e não recebe mais envios [decisão D-069] |
| Validação com a Gaby, domínio e VPS | Seguem em aberto no `plano.md` |

## Cuidados que economizam tempo

- [observado] Se uma mudança de estilo não aparece no painel ou no site, pare o servidor, apague a pasta `.next/dev` daquele app e suba de novo.
- [observado] Depois de mudar dados direto no banco, o site mostra a versão antiga até apagar `.next/dev` e `.next/cache` do site e reiniciar.
- [observado] Depois de mudar o leitor, remonte o contêiner com `pnpm leitor`; o painel ligado recarrega os botões novos sozinho.
- [observado] No painel, a letra mínima é 13 e o texto digitado é 14 [decisão D-081]. Os cantos seguem 4, 8, 16 e 20, com etiquetas redondas [decisão D-080].
