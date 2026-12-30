import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { buscarFatorAcumulado, calcularResultado, compoeFatorAcumulado, mesesEsperados, mesInicialParaAno, montarUrlSerieBCB, serieCobreIntervalo } from "./ipca";

const expect = (actual: unknown) => ({
  toBe: (expected: unknown) => assert.equal(actual, expected),
  toBeCloseTo: (expected: number, precisao = 2) => assert.ok(
    Math.abs((actual as number) - expected) < 10 ** -precisao,
    `esperado ${actual} próximo de ${expected}`,
  ),
});

describe("compoeFatorAcumulado", () => {
  test("um único mês de 1% vira fator 1.01", () => {
    expect(compoeFatorAcumulado([{ data: "01/07/1994", valor: "1" }])).toBeCloseTo(1.01, 6);
  });
  test("dois meses compõem multiplicativamente, não somam", () => {
    const fator = compoeFatorAcumulado([
      { data: "01/01/2000", valor: "10" },
      { data: "01/02/2000", valor: "10" },
    ]);
    // 1.10 * 1.10 = 1.21, nunca 1.20
    expect(fator).toBeCloseTo(1.21, 6);
  });
  test("aceita vírgula decimal, como o BCB devolve", () => {
    expect(compoeFatorAcumulado([{ data: "01/07/1994", valor: "0,5" }])).toBeCloseTo(1.005, 6);
  });
  test("rejeita série vazia", () => {
    assert.throws(() => compoeFatorAcumulado([]));
  });
  test("rejeita valor não numérico", () => {
    assert.throws(() => compoeFatorAcumulado([{ data: "01/07/1994", valor: "abc" }]));
  });
});

describe("calcularResultado", () => {
  test("fator 2x: dinheiro perdeu metade do poder de compra", () => {
    const resultado = calcularResultado(100, 2010, 1, 2);
    expect(resultado.valorNecessarioHoje).toBe(200);
    expect(resultado.perdaPercentual).toBeCloseTo(50, 6);
    expect(resultado.inflacaoAcumuladaPercentual).toBeCloseTo(100, 6);
  });
  test("referência cruzada: R$100 em 1994 com fator ~9.02x (fonte terceira, BCB SGS 433)", () => {
    const resultado = calcularResultado(100, 1994, 7, 9.022);
    expect(resultado.valorNecessarioHoje).toBeCloseTo(902.2, 1);
    expect(resultado.perdaPercentual).toBeCloseTo(88.92, 1);
  });
});

describe("mesInicialParaAno", () => {
  test("1994 começa em julho (criação do Real)", () => {
    expect(mesInicialParaAno(1994)).toBe(7);
  });
  test("qualquer outro ano começa em janeiro", () => {
    expect(mesInicialParaAno(2010)).toBe(1);
    expect(mesInicialParaAno(2026)).toBe(1);
  });
});

describe("mesesEsperados / serieCobreIntervalo", () => {
  const hoje = new Date(2026, 10, 15); // 15/11/2026 (mês 11, JS conta de 0)

  test("de 07/1994 a 11/2026 são 389 meses", () => {
    expect(mesesEsperados(1994, 7, hoje)).toBe(389);
  });
  test("série do tamanho certo cobre o intervalo", () => {
    const serie = Array.from({ length: 389 }, () => ({ data: "x", valor: "0,5" }));
    expect(serieCobreIntervalo(serie, 1994, 7, hoje)).toBe(true);
  });
  test("série com só 1 ou 2 meses de defasagem do IBGE ainda cobre", () => {
    const serie = Array.from({ length: 387 }, () => ({ data: "x", valor: "0,5" }));
    expect(serieCobreIntervalo(serie, 1994, 7, hoje)).toBe(true);
  });
  test("série claramente truncada (o bug do print: 12 meses em vez de 389) não cobre", () => {
    const serie = Array.from({ length: 12 }, () => ({ data: "x", valor: "2" }));
    expect(serieCobreIntervalo(serie, 1994, 7, hoje)).toBe(false);
  });
  test("série vazia não cobre", () => {
    expect(serieCobreIntervalo([], 1994, 7, hoje)).toBe(false);
  });
});

describe("buscarFatorAcumulado com fetch simulado", () => {
  function simularFetch(pontos: unknown) {
    return (async () => ({ ok: true, json: async () => pontos })) as typeof fetch;
  }

  test("percorre todos os meses de uma série longa, sem pular nenhum", async () => {
    // 389 meses (07/1994 a 11/2026) a 0,3% cada: compoeFatorAcumulado precisa
    // usar cada um dos 389 pontos, não só os primeiros.
    const originalFetch = global.fetch;
    global.fetch = simularFetch(Array.from({ length: 389 }, () => ({ data: "x", valor: "0,3" })));
    try {
      const fator = await buscarFatorAcumulado(1994, 7);
      expect(fator).toBeCloseTo(Math.pow(1.003, 389), 6);
    } finally {
      global.fetch = originalFetch;
    }
  });

  test("rejeita (lança erro) quando a série vem truncada, nunca devolve número parcial", async () => {
    const originalFetch = global.fetch;
    global.fetch = simularFetch(Array.from({ length: 12 }, () => ({ data: "x", valor: "2" })));
    try {
      await assert.rejects(() => buscarFatorAcumulado(1994, 7), /IPCA_SERIE_INCOMPLETA/);
    } finally {
      global.fetch = originalFetch;
    }
  });
});

describe("montarUrlSerieBCB", () => {
  test("usa a série 433 e o primeiro dia do mês informado", () => {
    expect(montarUrlSerieBCB(1994, 7)).toBe(
      "https://api.bcb.gov.br/dados/serie/bcdata.sgs.433/dados?formato=json&dataInicial=01/07/1994",
    );
  });
  test("mês padrão é julho (criação do Real)", () => {
    expect(montarUrlSerieBCB(2010)).toBe(
      "https://api.bcb.gov.br/dados/serie/bcdata.sgs.433/dados?formato=json&dataInicial=01/07/2010",
    );
  });
});
