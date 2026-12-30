import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { calcularResultado, compoeFatorAcumulado, montarUrlSerieBCB } from "./ipca";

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
    const resultado = calcularResultado(100, 2010, 2);
    expect(resultado.valorNecessarioHoje).toBe(200);
    expect(resultado.perdaPercentual).toBeCloseTo(50, 6);
    expect(resultado.inflacaoAcumuladaPercentual).toBeCloseTo(100, 6);
  });
  test("referência cruzada: R$100 em 1994 com fator ~9.02x (fonte terceira, BCB SGS 433)", () => {
    const resultado = calcularResultado(100, 1994, 9.022);
    expect(resultado.valorNecessarioHoje).toBeCloseTo(902.2, 1);
    expect(resultado.perdaPercentual).toBeCloseTo(88.92, 1);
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
