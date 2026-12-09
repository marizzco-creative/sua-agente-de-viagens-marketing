# AGENTS.md · Regras para qualquer IA neste repositório

Vale para Claude, Claude Code, Codex e qualquer outro agente.
Repositório de marca e marketing de **Gaby Mochi - Sua Agente de Viagens**, conduzido por **Lucas Venazzi**.
Daqui saem os arquivos, as instruções e as skills dos projetos da Gaby no Claude. O site e o painel moram no repositório irmão `sua-agente-de-viagens-apps`.

## 1. Antes de qualquer tarefa

1. Leia este arquivo inteiro. É curto de propósito.
2. Abra o `README.md` da pasta onde vai trabalhar.
3. Consulte `decisoes.md` antes de propor algo que já pode ter sido decidido.
4. Leia só o que a tarefa pede.

## 2. Nomes oficiais

| Item | Grafia correta | Erros comuns |
|---|---|---|
| Empresa | Sua Agente de Viagens | Sul Agência, Sua Agência |
| Pessoa | Gaby Mochi | Gabi, Mock, Moc |
| Assinatura | Gaby Mochi - Sua Agente de Viagens [decisão D-025] | Sua Agente de Viagens por Gaby Mochi |
| Instagram empresa | @suaagentedeviagens | |
| Instagram pessoa | @gabymochi | |

## 3. Hierarquia das fontes

1. Decisão em `decisoes.md`.
2. Direção de Lucas Venazzi.
3. Relato da Gaby: verdade sobre a operação de hoje, mas não define para onde a marca vai.

Tudo o que veio antes da aprovação de 2026-11-21 fica no repositório arquivado e nunca é fonte de verdade.

## 4. Selos obrigatórios

- `[relato]` alguém contou, ainda não verificado.
- `[observado]` visto em fonte, print ou site.
- `[hipótese]` suposição a testar.
- `[recomendação]` proposta de quem escreve.
- `[decisão D-000]` aprovado, com o número em `decisoes.md`.

Nunca transforme hipótese em fato. Nunca invente serviço, preço, destino dominado, prazo de suporte ou credencial.

## 5. Como escrever documentos

- Um assunto por arquivo. Se passar de 200 linhas, divida.
- Cabeçalho com título, data, fonte e status, e logo depois um resumo em 5 linhas.
- Tabelas e listas no lugar de parágrafos longos.
- Nome de arquivo em minúsculas, com hífen, sem acento.
- Ao criar ou mover arquivo, atualize o `README.md` da pasta.
- Português do Brasil, sem travessão.

## 6. Mapa do repositório

| Pasta | Para que serve |
|---|---|
| `_projeto/` | Bastidor: retomada, plano e rodadas [decisão D-090]. Não vai para a Gaby |
| `claude/` | Instruções dos projetos e skills da Gaby no Claude |
| `01_negocio/` | Quem é a empresa, serviços e público |
| `02_estrategia/` | Arquitetura de marca e papel dos dois perfis |
| `03_marca/` | Logos, manual em texto, formas, fotos do ensaio e pack para fornecedores |
| `04_design-system/` | Regras e peças para o Claude Design criar artes |
| `05_conteudo/` | Estratégia de conteúdo de 90 dias e ideias de posts |
| `06_instagram/` | Bio, destaques e fixados dos dois perfis |

## 7. Ao terminar uma sessão de trabalho

1. Registre o que mudou em `_projeto/rodadas/` com o nome `AAAA-MM-DD_rodada-NN.md`, curto, e acrescente a linha no `_projeto/README.md`. Vale também para sessões feitas no `sua-agente-de-viagens-apps` [decisão D-090].
2. Atualize `_projeto/retomada.md` e o status em `_projeto/plano.md`.
3. Se houve decisão, adicione em `decisoes.md` com número novo.
4. Atualize o `README.md` das pastas que mudaram.
5. Faça um commit curto em português descrevendo o que mudou.

## 8. Privacidade e Git

- Dados de clientes da Gaby nunca entram no repositório.
- Nunca grave senha, token ou chave de API em arquivo.
- Não exponha familiares ou clientes em conteúdo sem autorização registrada.
- Vídeos e arquivos pesados ficam fora do Git, no Drive da Gaby.
- Commits identificados por Lucas Venazzi. Não publique nada sem pedido explícito dele.
