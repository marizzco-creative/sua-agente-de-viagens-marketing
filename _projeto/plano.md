# Plano do projeto

- Data: 2026-12-09
- Fonte: plano do repositório arquivado `sua-agente-de-viagens`, iniciado em 2026-11-02 e trazido para cá [decisão D-090]
- Status: ativo, conduzido por Lucas Venazzi

## Resumo em 5 linhas

1. A Gaby enxerga como entrega logo, cores, templates, ajustes de perfil e site.
2. O que gera resultado é posicionamento, papel de cada perfil, direção de conteúdo e captação; o projeto entrega os dois.
3. Marca, manual e design system foram aprovados com a Gaby em 2026-11-21 [decisão D-045].
4. O site e o painel estão prontos no computador local, e as quatro fases do conector do Claude também.
5. Skills Gestão do App, Conteúdo Social e Design prontas; faltam instalar e testar as duas novas, terminar os templates, montar os projetos da Gaby e validar com ela. Instagram no lançamento [decisão D-093].

## Etapas

| # | Etapa | Status | Onde fica |
|---|---|---|---|
| 1 | Briefing e diagnóstico | Aprovado [decisão D-009] | `01_negocio/`, `02_estrategia/`; pesquisa no repositório arquivado |
| 2 | Identidade visual | Aprovada com a Gaby em 2026-11-21 [decisão D-045]: logo nova com kit, paleta de cinco cores, Instrument Sans e Instrument Serif [decisão D-046] | `03_marca/` |
| 3 | Manual de marca | Aprovado [decisão D-045]: 60 slides em https://claude.ai/artifact/DcnErJLRNMhHLMytBwX6u7 | `03_marca/manual/` |
| 4 | Design system | Publicado em https://claude.ai/artifact/W8ndwuYLU3cBLmnWmiJ7nK, versão 53, sem fotos da Magnific [decisões D-043, D-045 e D-097] | `04_design-system/` |
| 5 | Templates de post | Direção de conteúdo aprovada [decisão D-045]; templates 1 a 4 e 8 publicados como peças do design system; faltam 5, 6, 7, 9 e 10 [decisões D-096 e D-097], antes da validação com a Gaby [decisão D-093] | `05_conteudo/` |
| 6 | Otimização dos perfis | Fica para o dia do lançamento da marca [decisão D-093] | `06_instagram/` |
| 7 | Website | Ver a tabela abaixo | `sua-agente-de-viagens-apps` |

## Website

| Parte | Situação |
|---|---|
| Site e painel | Aprovados [decisão D-045] e revisados tela a tela até 08/12 [decisões D-076 a D-088]; rodam no computador local, site na 4100 e painel na 4101 [decisão D-067] |
| Pacotes | Publicado ou Inativo, sem rascunho [decisão D-075]; Noronha, Ushuaia e Canadá vindos da Orinter [decisão D-087] |
| Conector do Claude | Desenho aprovado [decisão D-089]. Fases 1 a 4 prontas em 09/12. Testado em produção pela conta de Lucas em 09/12, com Noronha e Ushuaia criados pelo orçamento [decisão D-095] |
| Para ir ao ar | Site e painel no ar na VPS desde 09/12. Faltam testar as skills Conteúdo Social e Design, desenhar os templates de post, o usuário e a chave da Gaby e a validação com ela [decisão D-093] |

## Ferramentas definidas

- Artes da Gaby: Claude Design, alimentado pelo design system [decisão D-004].
- Site: VPS Hostinger com Docker, domínio a comprar pela Gaby [decisão D-005].
- Site e produtos digitais: monorepo com Next.js e Payload CMS, front e back separados por API, PostgreSQL [decisão D-035].
- Operação da Gaby pela conta dela no Claude, com projetos e skills organizados por Lucas Venazzi [decisão D-068].

## Histórico

O diário das rodadas 1 a 43, o registro antigo de decisões e as ferramentas que geraram o kit da logo e o manual ficam no repositório arquivado `marizzco-creative/sua-agente-de-viagens` [decisão D-069]. As rodadas novas ficam em `rodadas/`.
