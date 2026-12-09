# Artefatos do Claude para recriar na conta da Gaby

- Data: 2026-12-09
- Fonte: cópia dos três artefatos publicados na conta de Lucas Venazzi
- Status: textos e imagens salvos; recriar na conta da Gaby

## Resumo em 5 linhas

1. [observado] Não existe transferir um artefato entre contas do Claude. O jeito é publicar uma cópia na conta da Gaby a partir destes arquivos.
2. [observado] Cada pasta guarda os arquivos de conteúdo do artefato em `project/` e as imagens em `imagens/`, cada uma com o nome do código que o artefato usa.
3. [observado] Na conta nova as imagens ganham códigos novos. Quem recriar precisa trocar cada `/_blob/<código antigo>` pelo código novo nos arquivos.
4. [observado] O design system tem o conteúdo em `04_design-system/sistema/project/`; aqui ficam só as imagens dele.
5. [recomendação] A recriação é feita por um Claude Code aberto no computador da Gaby, logado na conta dela, com o conector de artefatos.

## O que tem aqui

| Pasta | Artefato original | Tipo no Claude | Conteúdo |
|---|---|---|---|
| `manual-de-marca/` | https://claude.ai/artifact/DcnErJLRNMhHLMytBwX6u7 | Slides | 60 slides em `project/` e as imagens |
| `estrategia-de-conteudo/` | https://claude.ai/artifact/KKZ9sH83nmFPoQZXdGmxGW | Slides | Slides em `project/` e as imagens |
| `design-system/` | https://claude.ai/artifact/W8ndwuYLU3cBLmnWmiJ7nK | Design System | Só as imagens; o conteúdo está em `04_design-system/sistema/project/` |

## Pedido para colar no Claude da Gaby

Abra este repositório no Claude Code do computador dela, logado na conta da Gaby, e cole:

```text
Recrie na minha conta os três artefatos guardados em artefatos-claude/, um por vez, na ordem: design system, manual de marca, estratégia de conteúdo.

Para cada um:
1. Crie o artefato a partir do tipo indicado no README da pasta artefatos-claude, com o mesmo título do original: "Gaby Mochi - Sua Agente de Viagens - Design System", "... - Manual de Marca" e "... - Estratégia de Conteúdo".
2. Envie cada imagem da pasta imagens/ do artefato com upload_asset e anote o código novo de cada uma.
3. Numa cópia dos arquivos de conteúdo, troque cada /_blob/<código antigo> pelo /_blob/<código novo>. O nome do arquivo da imagem é o código antigo.
4. Publique os arquivos de conteúdo com publish_files, seguindo as instruções do tipo. Para o design system, o conteúdo vem de 04_design-system/sistema/project/ e o design-system.json vai por último.
5. Abra o artefato e confira se nenhuma imagem ficou quebrada antes de passar para o próximo.

No fim, me passe os três links novos.
```

## Depois de recriar

- Atualizar os links novos em `README.md` da raiz, `03_marca/README.md`, `04_design-system/README.md` e `05_conteudo/README.md`.
- Mudanças futuras passam a ser feitas no artefato da conta da Gaby.
