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
  valorNecessarioHoje: number;
  fatorAcumulado: number;
  perdaPercentual: number; // quanto do poder de compra original se perdeu, em %
  inflacaoAcumuladaPercentual: number;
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

/** Busca a série do IPCA desde o mês/ano informado e retorna o fator acumulado. */
export async function buscarFatorAcumulado(ano: number, mes: number = PRIMEIRO_MES_REAL): Promise<number> {
  const resposta = await fetch(montarUrlSerieBCB(ano, mes));
  if (!resposta.ok) throw new Error("IPCA_REQUISICAO_FALHOU");
  const pontos = (await resposta.json()) as PontoSerieBCB[];
  return compoeFatorAcumulado(pontos);
}

export function calcularResultado(valorOriginal: number, anoInicial: number, fatorAcumulado: number): ResultadoCalculo {
  const valorNecessarioHoje = valorOriginal * fatorAcumulado;
  const perdaPercentual = (1 - 1 / fatorAcumulado) * 100;
  const inflacaoAcumuladaPercentual = (fatorAcumulado - 1) * 100;
  return { valorOriginal, anoInicial, valorNecessarioHoje, fatorAcumulado, perdaPercentual, inflacaoAcumuladaPercentual };
}

export async function calcularPerdaDesdeAno(valorOriginal: number, ano: number): Promise<ResultadoCalculo> {
  const fatorAcumulado = await buscarFatorAcumulado(ano);
  return calcularResultado(valorOriginal, ano, fatorAcumulado);
}
