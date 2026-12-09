# Plano do projeto

- Data: 2026-12-09
- Fonte: plano do repositório arquivado `sua-agente-de-viagens`, iniciado em 2026-11-02 e trazido para cá [decisão D-090]
- Status: ativo, conduzido por Lucas Venazzi

## Resumo em 5 linhas

1. A Gaby enxerga como entrega logo, cores, templates, ajustes de perfil e site.
2. O que gera resultado é posicionamento, papel de cada perfil, direção de conteúdo e captação; o projeto entrega os dois.
3. Marca, manual e design system foram aprovados com a Gaby em 2026-11-21 [decisão D-045].
4. O site e o painel estão prontos no computador local, e as quatro fases do conector do Claude também.
5. Faltam o https da VPS e o teste do conector em produção; depois skills, projetos e templates da Gaby; então a validação com ela. Instagram no lançamento [decisão D-093].

## Etapas

| # | Etapa | Status | Onde fica |
|---|---|---|---|
| 1 | Briefing e diagnóstico | Aprovado [decisão D-009] | `01_negocio/`, `02_estrategia/`; pesquisa no repositório arquivado |
| 2 | Identidade visual | Aprovada com a Gaby em 2026-11-21 [decisão D-045]: logo nova com kit, paleta de cinco cores, Instrument Sans e Instrument Serif [decisão D-046] | `03_marca/` |
| 3 | Manual de marca | Aprovado [decisão D-045]: 60 slides em https://claude.ai/artifact/DcnErJLRNMhHLMytBwX6u7 | `03_marca/manual/` |
| 4 | Design system | Versão 5 em https://claude.ai/artifact/W8ndwuYLU3cBLmnWmiJ7nK, segue o manual [decisões D-043 e D-045] | `04_design-system/` |
| 5 | Templates de post | Direção de conteúdo aprovada [decisão D-045]; templates novos com a skill de Design, depois do site e antes da validação com a Gaby [decisão D-093] | `05_conteudo/` |
| 6 | Otimização dos perfis | Fica para o dia do lançamento da marca [decisão D-093] | `06_instagram/` |
| 7 | Website | Ver a tabela abaixo | `sua-agente-de-viagens-apps` |

## Website

| Parte | Situação |
|---|---|
| Site e painel | Aprovados [decisão D-045] e revisados tela a tela até 08/12 [decisões D-076 a D-088]; rodam no computador local, site na 4100 e painel na 4101 [decisão D-067] |
| Pacotes | Publicado ou Inativo, sem rascunho [decisão D-075]; Noronha, Ushuaia e Canadá vindos da Orinter [decisão D-087] |
| Conector do Claude | Desenho aprovado [decisão D-089]. Fase 1, o conector básico com as travas, pronta em 08/12. Fase 2, o leitor da Orinter com o botão Ler orçamento, pronta em 09/12. Fase 3, o pacote completo a partir da Orinter, pronta em 09/12. Fase 4, fotos do hotel, ordem, atualização, blog, textos e estatísticas, pronta em 09/12. Falta o teste em produção |
| Para ir ao ar | Configurar a VPS KVM 2 da Hostinger, já contratada, e apontar o domínio da Gaby, já com acesso de Lucas. Testar o conector em produção pela conta de Lucas e depois validar com a Gaby [decisão D-092] |

## Ferramentas definidas

- Artes da Gaby: Claude Design, alimentado pelo design system [decisão D-004].
- Site: VPS Hostinger com Docker, domínio a comprar pela Gaby [decisão D-005].
- Site e produtos digitais: monorepo com Next.js e Payload CMS, front e back separados por API, PostgreSQL [decisão D-035].
- Operação da Gaby pela conta dela no Claude, com projetos e skills organizados por Lucas Venazzi [decisão D-068].

## Histórico

O diário das rodadas 1 a 43, o registro antigo de decisões e as ferramentas que geraram o kit da logo e o manual ficam no repositório arquivado `marizzco-creative/sua-agente-de-viagens` [decisão D-069]. As rodadas novas ficam em `rodadas/`.
