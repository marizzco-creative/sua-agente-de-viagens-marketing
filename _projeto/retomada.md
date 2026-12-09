# Retomada da próxima conversa

- Data: 2026-12-09
- Fonte: sessões de construção do conector com Lucas Venazzi
- Status: ativo, substituir a cada fim de leva

## Resumo em 5 linhas

1. [observado] O painel foi redesenhado e revisado tela a tela em 08/12 [decisões D-076 a D-081].
2. [observado] A página inicial foi reordenada e a página do pacote passou ao modelo do orçamento da Orinter [decisões D-082 e D-083]. O registro está na rodada 45.
3. [observado] Fases 1 e 2 do conector prontas e enviadas ao GitHub em 09/12. O bastidor do projeto passou a morar aqui [decisão D-090].
4. [recomendação] O título novo do topo aguarda a escolha de Lucas entre as opções abaixo.
5. [observado] O cinza neutro da D-080 ainda não foi aplicado no site, só no painel.

## Próxima conversa: fase 3 do conector, o pacote completo

- [decisão D-089] Conector MCP oficial do Payload dentro do painel, para o Claude da Gaby cuidar de todas as áreas, com login pela conta dela.
- [decisão D-089] O orçamento da Orinter entra pelo link: o painel abre o link num navegador próprio, lê os dados e guarda as fotos originais do hotel.
- [decisão D-088] O modelo de resultado continua sendo o pacote Fernando de Noronha.
- [observado] O desenho completo, a inspeção do link e as pendências estão na rodada 46.
- [observado] A especificação está em `sua-agente-de-viagens-apps/especificacoes/conector-do-app/`, com quatro fases de construção.
- [observado] Fase 1 pronta no computador local e commitada em 08/12: conector em `http://localhost:4101/api/mcp`, chave em Configurações > Chaves do conector. Resultado em `especificacoes/conector-do-app/fase-1-conector-basico.md`.
- [observado] Fase 2 pronta no computador local e commitada em 09/12: leitor em contêiner na 4102, ligado com `pnpm leitor`, e botão `lerOrcamentoOrinter`. Resultado em `especificacoes/conector-do-app/fase-2-leitor-da-orinter.md` e na rodada 47.
- [observado] A versão do conector do painel entra só por chave; o login da Gaby precisa de decisão antes da VPS.
- [recomendação] Seguir para a fase 3: criar o pacote Inativo a partir do resultado do leitor, guardar as fotos e recriar Noronha igual ao modelo [decisão D-088].

## Onde está cada coisa

| O quê | Onde |
|---|---|
| Código do site e do painel | `Desktop/sua-agente-de-viagens-apps/`, com `apps/site`, `apps/painel` e `compartilhado` |
| Decisões numeradas | `decisoes.md`, na raiz deste repositório, próxima livre D-091 |
| Diário da sessão | `_projeto/rodadas/2026-12-09_rodada-47.md`, neste repositório. As rodadas 1 a 43 ficam no repositório arquivado |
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
| Git | Apps e marketing enviados ao GitHub em 09/12 pela conta `marizzco`. O repositório `sua-agente-de-viagens` está arquivado no GitHub e não recebe mais envios [decisão D-069] |
| Validação com a Gaby, domínio e VPS | Seguem em aberto no `plano.md` |

## Cuidados que economizam tempo

- [observado] Se uma mudança de estilo não aparece no painel ou no site, pare o servidor, apague a pasta `.next/dev` daquele app e suba de novo.
- [observado] Depois de mudar dados direto no banco, o site mostra a versão antiga até apagar `.next/dev` e `.next/cache` do site e reiniciar.
- [observado] No painel, a letra mínima é 13 e o texto digitado é 14 [decisão D-081]. Os cantos seguem 4, 8, 16 e 20, com etiquetas redondas [decisão D-080].
