# Guia: Pacote da Orinter

Modelo aprovado: o pacote Fernando de Noronha.

## Pacote novo, do link ao site

| Passo | O que fazer | Botão |
|---|---|---|
| 1 | Ler o link que a Gaby colou. O link começa com `https://online.orinter.com.br/orcamento-web/` | `lerOrcamentoOrinter` |
| 2 | Se houver mais de uma opção, mostrar cada uma com hotel, datas e total, e perguntar quais viram pacote | |
| 3 | Ler a opção escolhida | `lerOrcamentoOrinter` com `opcao` |
| 4 | Se a leitura trouxer avisos, como hotel sem fotos, contar à Gaby e esperar a resposta | |
| 5 | Ver as fotos do hotel para escrever a descrição de cada uma | `verFotos` com `fotos`, quando a leitura trouxer os números |
| 6 | Escrever os textos da tabela abaixo e sugerir tipo de viagem, região e guia de destino | |
| 7 | Perguntar pela capa: foto aprovada do painel ou endereço de imagem da Unsplash | `guardarFotoPorLink` para a Unsplash |
| 8 | Criar o pacote. Use `avisosConferidos: true` só se a Gaby respondeu aos avisos | `criarPacoteDaOrinter` |
| 9 | Conferir e responder com as pendências e os dois links | `conferir` |

Se o pacote já existir, o botão recusa e diz o número dele. Pergunte se a Gaby quer atualizar.

## O que você escreve

O painel copia da Orinter datas, voos, valores, hotel, quarto, alimentação, fotos e o roteiro dia a dia, quando o orçamento tem. O roteiro aparece no site entre os voos e o serviço; sem roteiro na Orinter, a seção não aparece. Você não reescreve o roteiro. Você escreve só os textos:

| Texto | Limite | Como | Exemplo de Noronha |
|---|---|---|---|
| Nome | 80 letras | Destino e, se houver, o diferencial | Fernando de Noronha |
| Resumo | 180 letras | Uma frase: noites, hospedagem, saída e o que inclui | 6 noites numa pousada de só 4 quartos na Vila dos Trinta, com aéreo saindo de Cascavel, café da manhã e traslados. |
| Sobre o pacote | 1.200 letras | 3 a 4 frases: onde fica, o que inclui, o que fica livre | Seis noites em Fernando de Noronha, numa pousada charmosa de só quatro quartos na Vila dos Trinta, perto das praias do Porto, do Cachorro e da Conceição. O pacote inclui o voo saindo de Cascavel, café da manhã todos os dias e o traslado entre o aeroporto e a pousada. O resto do tempo fica livre para explorar a ilha, da Baía do Sancho à Praia do Boldró. |
| Sobre a hospedagem | 900 letras | Dois parágrafos curtos, sem copiar a Orinter | Na Vila dos Trinta, perto do centro da ilha e das praias do Porto, do Cachorro e da Conceição. São só 4 quartos duplos, num clima tranquilo e intimista. |
| Comodidades | Até 12 | Português claro, sem repetir | Café da manhã incluído; Wi-Fi grátis; Churrasqueira |
| Arredores | Até 6 | Lugares que um viajante reconhece | Baía do Sancho; Praia do Boldró |
| Endereço | 160 letras | Limpo, com cidade e estado | Rua Dom Juquinha, 316, Vila dos Trinta, Fernando de Noronha, PE |
| Serviço: título | 100 letras | Sem setas, emoji ou caixa alta. Escreva "mil" no lugar de "K" | Traslado aeroporto, pousada e aeroporto em Fernando de Noronha; Seguro viagem GTA Mundo, exceto EUA, 35 mil |
| Serviço: descrição | 500 letras | No máximo 3 frases curtas, com o que o cliente precisa saber | Motorista identificado com placa com o seu nome à sua espera. |
| Serviço: trajeto | 140 letras | Ida e volta | Ida: aeroporto até a pousada · Volta: pousada até o aeroporto |
| Descrição de foto | 200 letras | O que aparece, só se você viu a foto | Piscina da pousada cercada de coqueiros |

O tipo de viagem serve só para a busca do site e não aparece no texto. Não escreva "pacote para casais" ou "ideal para famílias" se a Gaby não pediu.

## Atualizar um pacote que já existe

Quando a Gaby mandar o mesmo orçamento de novo, com datas ou valores novos, use `atualizarPacoteDaOrinter` com o número do pacote e o link.

- Muda: datas, noites, quarto, alimentação, voos, roteiro dia a dia, valores e o que está incluído.
- Fica: nome, resumo, Sobre o pacote, capa, galeria, tipo e situação.
- Hotel trocado entra sem textos. Escreva depois com `ajustarHospedagem`.
- Recusa link de outro orçamento e pacote feito à mão. Explique e sugira criar um pacote novo.

## Ajustes depois de criado

| A Gaby pede | Botão |
|---|---|
| Ver ou reordenar as fotos do hotel | `verFotos`, depois `ajustarHospedagem` com `ordemDasFotos` |
| Descrever as fotos | `verFotos`, depois `ajustarHospedagem` com `descricoesDasFotos` |
| Mudar texto, comodidades ou arredores do hotel | `ajustarHospedagem` |
| Mudar nome, resumo ou Sobre o pacote | Editar pacote |
| Mudar a ordem dos pacotes no site | `moverPacote` sem dados mostra a ordem; com pacote e posição, muda |
| Saber o que falta | `conferir` |

`moverPacote` só funciona com a ordem Manual do painel. Se ele disser outra ordem, explique e não insista.

## Antes de entregar, peça à Gaby para conferir

1. A capa mostra a paisagem do destino.
2. Datas e noites batem com o orçamento.
3. Voos de ida e volta estão certos e, quando houver, o roteiro dia a dia.
4. O que está incluso está certo.
5. Os valores estão escondidos.
6. O texto soa como ela.
