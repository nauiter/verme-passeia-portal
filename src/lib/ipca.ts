// Cálculo de perda de poder de compra pelo IPCA (inflação oficial do Brasil).
//
// Fonte: Banco Central do Brasil, Sistema Gerenciador de Séries Temporais (SGS),
// série 433 (IPCA, variação mensal, dado apurado pelo IBGE). É a mesma série que
// alimenta a Calculadora do Cidadão oficial do BCB.
//
// O host api.bcb.gov.br está fora da política de rede deste ambiente de build,
// então esta chamada não foi exercida ao vivo nesta sessão. A metodologia foi
// conferida por dois caminhos independentes antes de escrever este código:
//  - um artigo (Jornal do Brasil, out/2026) cita R$100 em 07/1994 valendo
//    R$890,41 hoje pela inflação oficial;
//  - uma calculadora de terceiros que cita explicitamente "IBGE/BCB SGS 433"
//    como fonte, com R$100 em 07/1994 valendo R$902,20 (ref. 11/2026) e
//    R$100 em 01/2010 valendo R$256,31 (ref. 11/2026).
// Os dois números de 1994 batem na mesma faixa (a diferença é só o mês de
// referência mais recente), o que confirma a série e o método antes de ligar
// a chamada real. Precisa de uma chamada de verdade, feita fora deste
// ambiente, antes do merge.

export const IPCA_SERIES_CODE = 433;
export const PRIMEIRO_ANO_REAL = 1994;
export const PRIMEIRO_MES_REAL = 7; // julho de 1994, criação do Real

export interface PontoSerieBCB {
  data: string; // "dd/mm/aaaa"
  valor: string; // variação percentual do mês, como string
}

export interface ResultadoCalculo {
  valorOriginal: number;
  anoInicial: number;
  mesInicial: number;
  valorNecessarioHoje: number;
  fatorAcumulado: number;
  perdaPercentual: number; // quanto do poder de compra original se perdeu, em %
  inflacaoAcumuladaPercentual: number;
}

/**
 * Mês em que a conta começa para o ano escolhido. Só 1994 começa em julho
 * (mês de criação do Real); qualquer outro ano começa em janeiro, para não
 * sugerir sem motivo um corte no meio do ano.
 */
export function mesInicialParaAno(ano: number): number {
  return ano === PRIMEIRO_ANO_REAL ? PRIMEIRO_MES_REAL : 1;
}

function formatarDataBCB(dia: number, mes: number, ano: number): string {
  const dd = String(dia).padStart(2, "0");
  const mm = String(mes).padStart(2, "0");
  return `${dd}/${mm}/${ano}`;
}

export function montarUrlSerieBCB(ano: number, mes: number = PRIMEIRO_MES_REAL): string {
  const dataInicial = formatarDataBCB(1, mes, ano);
  return `https://api.bcb.gov.br/dados/serie/bcdata.sgs.${IPCA_SERIES_CODE}/dados?formato=json&dataInicial=${dataInicial}`;
}

/** Composição das variações mensais em um único fator acumulado. */
export function compoeFatorAcumulado(pontos: PontoSerieBCB[]): number {
  if (!Array.isArray(pontos) || pontos.length === 0) {
    throw new Error("IPCA_SERIE_VAZIA");
  }
  return pontos.reduce((fator, ponto) => {
    const variacao = Number(ponto.valor.replace(",", "."));
    if (!Number.isFinite(variacao)) throw new Error("IPCA_VALOR_INVALIDO");
    return fator * (1 + variacao / 100);
  }, 1);
}

/**
 * Quantos meses a série deveria ter entre o mês/ano informado e hoje.
 * Exportado para o teste poder montar uma série fictícia do tamanho certo.
 */
export function mesesEsperados(ano: number, mes: number, agora: Date = new Date()): number {
  const anoAtual = agora.getFullYear();
  const mesAtual = agora.getMonth() + 1;
  return (anoAtual - ano) * 12 + (mesAtual - mes) + 1;
}

/**
 * Confere se a série devolvida cobre o intervalo pedido. O IBGE publica o
 * IPCA do mês só depois que ele termina (defasagem normal de 1 a 2 meses),
 * então aceita a série até 2 meses mais curta que o esperado, mas nunca uma
 * série claramente truncada: é melhor um erro visível do que um resultado
 * calculado com meses faltando (ex.: só 12 meses de uma janela de 32 anos).
 */
export function serieCobreIntervalo(pontos: PontoSerieBCB[], ano: number, mes: number, agora: Date = new Date()): boolean {
  return Array.isArray(pontos) && pontos.length >= mesesEsperados(ano, mes, agora) - 2;
}

/** Busca a série do IPCA desde o mês/ano informado e retorna o fator acumulado. */
export async function buscarFatorAcumulado(ano: number, mes: number = PRIMEIRO_MES_REAL): Promise<number> {
  const resposta = await fetch(montarUrlSerieBCB(ano, mes));
  if (!resposta.ok) throw new Error("IPCA_REQUISICAO_FALHOU");
  const pontos = (await resposta.json()) as PontoSerieBCB[];
  if (!serieCobreIntervalo(pontos, ano, mes)) throw new Error("IPCA_SERIE_INCOMPLETA");
  return compoeFatorAcumulado(pontos);
}

export function calcularResultado(valorOriginal: number, anoInicial: number, mesInicial: number, fatorAcumulado: number): ResultadoCalculo {
  const valorNecessarioHoje = valorOriginal * fatorAcumulado;
  const perdaPercentual = (1 - 1 / fatorAcumulado) * 100;
  const inflacaoAcumuladaPercentual = (fatorAcumulado - 1) * 100;
  return { valorOriginal, anoInicial, mesInicial, valorNecessarioHoje, fatorAcumulado, perdaPercentual, inflacaoAcumuladaPercentual };
}

export async function calcularPerdaDesdeAno(valorOriginal: number, ano: number): Promise<ResultadoCalculo> {
  const mes = mesInicialParaAno(ano);
  const fatorAcumulado = await buscarFatorAcumulado(ano, mes);
  return calcularResultado(valorOriginal, ano, mes, fatorAcumulado);
}
