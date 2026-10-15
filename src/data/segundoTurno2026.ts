import cover from "@/assets/segundo-turno-2026.webp.asset.json";
import coverSmall from "@/assets/segundo-turno-2026-800w.webp.asset.json";
import share from "@/assets/segundo-turno-2026-share.webp.asset.json";

type Bilingual = { pt: string; en: string };

export const forecast = {
  path: "/segundo-turno-2026",
  id: "20261015-01",
  date: "2026-10-15",
  deadline: "2026-10-25",
  probability: 0.7446,
  base: 0.7538,
  cover: cover.url,
  coverSmall: coverSmall.url,
  share: share.url,
  title: {
    pt: "Segundo Turno 2026: pesquisas, cenário e previsão",
    en: "Brazil's 2026 runoff: polls, outlook and forecast",
  },
  description: {
    pt: "Nauiter Master analisa o segundo turno entre Flávio Bolsonaro e Lula. Registro de 15/10/2026, com fontes, premissas e limites da previsão autoral.",
    en: "Nauiter Master examines the runoff between Flávio Bolsonaro and Lula. An October 15, 2026 snapshot with sources, assumptions and limits of an authorial forecast.",
  },
  intro: {
    pt: "O histórico aponta uma direção. As pesquisas estreitam o caminho. Entre uma coisa e outra, ainda existe uma eleição.",
    en: "History points one way. The polls narrow the path. Between the two, there is still an election.",
  },
  alt: {
    pt: "Capa Brasil Eleições 2026 Segundo Turno, com Flávio Bolsonaro e Lula frente a frente",
    en: "Brazil 2026 presidential runoff cover, with Flávio Bolsonaro and Lula facing each other",
  },
  methodology: {
    pt: "Os percentuais são os do cenário autoral enviado, não de uma pesquisa eleitoral, do TSE ou de uma previsão da FGV. São probabilidades de vitória, não intenções de voto. A metodologia não está integralmente documentada: os pesos aproximam as etapas por atualização de chances relativas, com diferenças de arredondamento; o desconto final de 10,48 pontos percentuais não tem fórmula informada. Não houve validação independente do modelo nem das simulações de sensibilidade.",
    en: "These figures belong to the submitted authorial scenario, not to an electoral poll, the TSE or an FGV forecast. They are win probabilities, not voting intentions. The methodology is not fully documented: updating relative odds with the weights approximates the steps, with rounding differences; no formula is supplied for the final 10.48 percentage point discount. Neither the model nor its sensitivity simulations have been independently validated.",
  },
  pollNote: {
    pt: "O material informa média de 3,63 pontos de vantagem para Flávio em sete pesquisas, de Lula à frente por 1,72 ponto (Vox Brasil) a Flávio à frente por 9,28 (Gerp), em votos válidos. Essa agregação e a padronização das bases não puderam ser reproduzidas integralmente. Cada levantamento tem período de campo, amostra e margem próprios; uma média simples não herda automaticamente a margem de erro de uma pesquisa.",
    en: "The submitted material reports an average 3.63 point lead for Flávio across seven polls, ranging from Lula ahead by 1.72 points (Vox Brasil) to Flávio ahead by 9.28 (Gerp), in valid votes. This aggregation and its vote-base standardization could not be fully reproduced. Each survey has its own field dates, sample and margin; a simple average does not automatically inherit an individual poll's margin of error.",
  },
  conclusion: {
    pt: "O cenário enviado favorece Flávio Bolsonaro. O resultado do primeiro turno e parte dos levantamentos sustentam essa direção, mas não decretam o desfecho. A reação de Lula, os debates e mudanças na distribuição dos votos podem alterar a disputa. Histórico não é sentença.",
    en: "The submitted scenario favors Flávio Bolsonaro. The first-round result and some surveys support that direction, but do not determine the outcome. Lula's recovery, debates and changes in vote distribution could alter the race. History is not a sentence.",
  },
};

export const forecastStages: { label: Bilingual; probability: number }[] = [
  { label: { pt: "Ponto de partida", en: "Starting point" }, probability: .7538 },
  { label: { pt: "Margem curta", en: "Narrow margin" }, probability: .705 },
  { label: { pt: "Pesquisas do 2º turno", en: "Runoff polls" }, probability: .8265 },
  { label: { pt: "Viés das pesquisas", en: "Polling bias" }, probability: .8758 },
  { label: { pt: "Reação de Lula / 6x1", en: "Lula recovery / workweek" }, probability: .8494 },
  { label: { pt: "Cenário final", en: "Final scenario" }, probability: .7446 },
];

export const forecastFactors: { title: Bilingual; text: Bilingual; weight: number; probability: number }[] = [
  {
    title: { pt: "Margem curta no primeiro turno", en: "Narrow first-round margin" },
    text: {
      pt: "Flávio teve 47,03% e Lula 45,16% dos votos válidos, diferença de 1,87 ponto. A FGV apresenta um modelo RPA com 70,5% de chance de confirmação da liderança e uma versão híbrida próxima de 81%. Não são os 74,5% deste cenário.",
      en: "Flávio received 47.03% and Lula 45.16% of valid votes, a 1.87 point gap. FGV presents an RPA model with a 70.5% chance of the leader winning and a hybrid version near 81%. Neither is this scenario's 74.5%.",
    },
    weight: .78, probability: .705,
  },
  {
    title: { pt: "Pesquisas do segundo turno", en: "Runoff polls" },
    text: {
      pt: "O cenário usa sete pesquisas posteriores ao primeiro turno e atribui a elas uma vantagem média de 3,63 pontos para Flávio em votos válidos. Média e extremos são informações do material original, com a ressalva de agregação descrita abaixo.",
      en: "The scenario uses seven polls conducted after the first round and assigns them an average 3.63 point lead for Flávio in valid votes. The average and extremes are supplied by the original material, subject to the aggregation caveat below.",
    },
    weight: 1.99, probability: .8265,
  },
  {
    title: { pt: "Hipótese de repetição do erro", en: "Assumed recurring polling error" },
    text: {
      pt: "O material atribui à AtlasIntel um erro de 4,77 pontos na diferença do primeiro turno e supõe que 30% desse erro se repita. Essa hipótese pertence ao cenário, não é uma correção demonstrada para o segundo turno.",
      en: "The material attributes a 4.77 point first-round gap error to AtlasIntel and assumes 30% of that error recurs. This is a scenario assumption, not a demonstrated correction for the runoff.",
    },
    weight: 1.48, probability: .8758,
  },
  {
    title: { pt: "Reação de Lula e jornada de trabalho", en: "Lula recovery and the working week" },
    text: {
      pt: "O PoderData citado apresenta Flávio com 51% e Lula com 49% nos votos válidos. O cenário também atribui peso político à tramitação da proposta sobre a escala 6x1 em 14/10. Aceleração de calendário não equivale à entrada em vigor de uma nova jornada.",
      en: "The cited PoderData poll shows Flávio at 51% and Lula at 49% of valid votes. The scenario also assigns political weight to the October 14 proceedings on the six-day working week proposal. An expedited calendar is not the same as a new working week becoming law.",
    },
    weight: .8, probability: .8494,
  },
];

export const forecastWatch: Bilingual[] = [
  {
    pt: "Erro das pesquisas: o material informa 83,9% de chance de Flávio vencer se o erro for metade do anterior e 68,5% se for 50% maior. São simulações fornecidas, sem fórmula disponível para reprodução.",
    en: "Polling error: the material reports an 83.9% win chance for Flávio if the error is half the previous one and 68.5% if it is 50% larger. These are supplied simulations with no formula available for reproduction.",
  },
  {
    pt: "Reação de Lula: acompanhar as próximas rodadas. O cenário informa queda para 66,7% se o peso desse fator passar de 0,80 para 0,40, também sem simulação reproduzível.",
    en: "Lula's recovery: watch subsequent surveys. The scenario reports a drop to 66.7% if this factor's weight changes from 0.80 to 0.40, again without a reproducible simulation.",
  },
  {
    pt: "Recorte mais recente: usando apenas PoderData, Quaest e BTG/Nexus, o material informa 72,1%. Se a vantagem desaparecer em novas rodadas, a previsão perde parte de sua base.",
    en: "Recent surveys only: using PoderData, Quaest and BTG/Nexus, the material reports 72.1%. If the lead disappears in subsequent polls, the forecast loses part of its basis.",
  },
  {
    pt: "Eleitores dos candidatos eliminados: apoio partidário não transfere automaticamente votos. Debates e mudanças nas escolhas desse grupo podem alterar o cenário.",
    en: "Eliminated candidates' voters: party endorsements do not automatically transfer votes. Debates and changes in this group's choices could shift the scenario.",
  },
];

export const forecastFaq: { question: Bilingual; answer: Bilingual }[] = [
  {
    question: { pt: "Quem é favorito neste cenário?", en: "Who is favored in this scenario?" },
    answer: { pt: "Flávio Bolsonaro, com 74,5% no cenário autoral de 15/10/2026; Lula tem 25,5%. São probabilidades condicionadas às premissas enviadas e à metodologia incompleta, não garantia de vitória nem percentual de votos.", en: "Flávio Bolsonaro, at 74.5% in the October 15, 2026 authorial scenario; Lula has 25.5%. These probabilities depend on the submitted assumptions and incomplete methodology. They are neither a guarantee nor vote shares." },
  },
  {
    question: { pt: "Já houve virada em segundo turno presidencial?", en: "Has a presidential runoff overturned the first-round lead?" },
    answer: { pt: "Nas sete disputas presidenciais brasileiras decididas em segundo turno entre 1989 e 2022, o líder do primeiro turno venceu. O material cita 30 viradas em 120 segundos turnos estaduais desde 1990. Esse histórico não torna impossível uma virada futura.", en: "In the seven Brazilian presidential elections decided by a runoff between 1989 and 2022, the first-round leader won. The material cites 30 reversals across 120 state gubernatorial runoffs since 1990. That history does not make a future reversal impossible." },
  },
  {
    question: { pt: "O que dizem as pesquisas?", en: "What do the polls say?" },
    answer: forecast.pollNote,
  },
  {
    question: { pt: "O que pode mudar a previsão?", en: "What could change the forecast?" },
    answer: { pt: "Novas pesquisas, erros de medição, debates e mudanças nas escolhas dos eleitores. As faixas de sensibilidade apresentadas são as do material original, não intervalos de confiança estatisticamente validados.", en: "New surveys, measurement errors, debates and changes in voters' choices. The supplied sensitivity ranges are not statistically validated confidence intervals." },
  },
  {
    question: { pt: "Quando é o segundo turno?", en: "When is the runoff?" },
    answer: { pt: "Domingo, 25 de outubro de 2026. O critério do cenário é a proclamação do eleito pelo TSE: SIM para Flávio Bolsonaro; NÃO para Lula. Esta página não acompanha a apuração.", en: "Sunday, October 25, 2026. The scenario resolves against the TSE's proclamation of the elected president: YES for Flávio Bolsonaro; NO for Lula. This page does not track the vote count." },
  },
];

export const forecastSources = [
  { title: "TSE: Flávio Bolsonaro e Lula disputam o segundo turno", url: "https://www.tse.jus.br/comunicacao/noticias/2026/Outubro/flavio-bolsonaro-e-lula-vao-disputar-o-2o-turno-para-a-presidencia-da-republica" },
  { title: "Correio 24 Horas: histórico das eleições presidenciais", url: "https://www.correio24horas.com.br/eleicoes/flavio-sai-na-frente-mas-lula-pode-virar-veja-o-que-revela-o-historico-das-eleicoes-no-brasil-1026" },
  { title: "A Tarde: viradas nos segundos turnos estaduais", url: "https://atarde.com.br/eleicoes/as-4-viradas-do-pt-que-podem-inspirar-lula-no-2-turno-1405531" },
  { title: "FGV EAESP: Voto a Voto, Lula contra a matemática", url: "https://eaesp.fgv.br/noticias/voto-voto-lula-contra-matematica-no-2o-turno" },
  { title: "Money Times: Datafolha de 08/10", url: "https://www.moneytimes.com.br/datafolha-8-de-outubro-de-2026-gaep/" },
  { title: "Metrópoles: AtlasIntel e Vox Brasil", url: "https://www.metropoles.com/brasil/atlasintel-flavio-tem-528-e-lula-472-no-2o-turno-em-votos-validos" },
  { title: "Exame: AtlasIntel e comparação com o primeiro turno", url: "https://exame.com/brasil/pesquisa-atlasintel-2o-turno-flavio-bolsonaro-abre-54-pontos-de-vantagem-sobre-lula/" },
  { title: "Poder360: Quaest de 14/10", url: "https://www.poder360.com.br/poder-eleicoes-2026/flavio-tem-46-e-lula-tem-44-no-2o-turno-diz-quaest/" },
  { title: "Poder360: PoderData/Aya", url: "https://www.poder360.com.br/poderdata/lula-reage-e-vai-a-49-contra-51-de-flavio-diz-poderdata-aya/" },
  { title: "TVT News: referência de pesquisa citada no material", url: "https://tvtnews.com.br/primeira-pesquisa-quaest-presidente-2-turn14-10/" },
  { title: "Cláudio Dantas: Gerp", url: "https://claudiodantas.com.br/flavio-vantagem-74-pontos-lula-polymarket/" },
  { title: "Wikipedia: pesquisas eleitorais de 2026", url: "https://en.wikipedia.org/wiki/Opinion_polling_for_the_2026_Brazilian_presidential_election" },
  { title: "Exame: eleitores dos candidatos eliminados", url: "https://exame.com/brasil/lula-ou-flavio-quaest-mostra-para-onde-vao-os-votos-de-cury-caiado-e-renan-santos/" },
  { title: "A Crítica: apoios para o segundo turno", url: "https://acritica.net/eleicoes-2026/caiado-zema-e-cury-apoiam-flavio-no-2o-turno-renan-santos-libera-eleitores/" },
  { title: "Poder360: tramitação da proposta sobre a escala 6x1", url: "https://www.poder360.com.br/poder-congresso/senado-aprova-fim-da-escala-6-x-1-e-fortalece-campanha-de-lula/" },
  { title: "Polymarket: referência externa, fora do cálculo", url: "https://polymarket.com/event/brazil-presidential-election" },
];

export const formatForecastPercent = (value: number, language: "pt" | "en") =>
  new Intl.NumberFormat(language === "en" ? "en-US" : "pt-BR", { style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value);