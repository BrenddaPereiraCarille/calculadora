const { tokenizar, converterParaPosfixa, avaliar } = require("./core");

function calcular(texto) {
  return avaliar(converterParaPosfixa(tokenizar(texto)));
}

describe("tokenizar", () => {
  it("separa números e operadores", () => {
    expect(tokenizar("2+3")).toEqual(["2", "+", "3"]);
  });

  it("aceita números decimais como um único token", () => {
    expect(tokenizar("2.5*4")).toEqual(["2.5", "*", "4"]);
  });

  it("ignora espaços", () => {
    expect(tokenizar("10 / 2")).toEqual(["10", "/", "2"]);
  });

  it("separa parênteses", () => {
    expect(tokenizar("(1+2)")).toEqual(["(", "1", "+", "2", ")"]);
  });
});

describe("converterParaPosfixa", () => {
  it("converte uma soma simples", () => {
    expect(converterParaPosfixa(["2", "+", "3"])).toEqual(["2", "3", "+"]);
  });

  it("respeita a precedência da multiplicação", () => {
    expect(converterParaPosfixa(["2", "+", "3", "*", "4"])).toEqual(["2", "3", "4", "*", "+"]);
  });

  it("respeita os parênteses", () => {
    expect(converterParaPosfixa(["(", "2", "+", "3", ")", "*", "4"])).toEqual(["2", "3", "+", "4", "*"]);
  });
});

describe("avaliar", () => {
  it("calcula uma soma", () => {
    expect(avaliar(["2", "3", "+"])).toBe(5);
  });

  it("calcula com precedência, na ordem pós-fixa", () => {
    expect(avaliar(["2", "3", "4", "*", "+"])).toBe(14);
  });

  it("calcula subtração na ordem certa", () => {
    expect(avaliar(["10", "4", "-"])).toBe(6);
  });

  it("calcula divisão na ordem certa", () => {
    expect(avaliar(["10", "4", "/"])).toBe(2.5);
  });

  it("calcula com números decimais", () => {
    expect(avaliar(["2.5", "4", "*"])).toBe(10);
  });

  it("calcula subtração com resultado negativo", () => {
    expect(avaliar(["3", "10", "-"])).toBe(-7);
  });
});

describe("calcular: parênteses aninhados", () => {
  it("resolve dois grupos de parênteses", () => {
    expect(calcular("((2+3)*(4-1))")).toBe(15);
  });

  it("resolve parênteses dentro de parênteses", () => {
    expect(calcular("(1+(2*(3+4)))")).toBe(15);
  });

  it("aceita parênteses desnecessários", () => {
    expect(calcular("((10))")).toBe(10);
  });

  it("resolve parênteses no meio da expressão", () => {
    expect(calcular("2*(3+(4-1))")).toBe(12);
  });
});

describe("calcular: divisão por zero", () => {
  it("lança erro ao dividir por zero", () => {
    expect(() => calcular("1/0")).toThrow("Divisão por zero");
  });

  it("lança erro quando o zero aparece no meio da expressão", () => {
    expect(() => calcular("(5-5)/0")).toThrow("Divisão por zero");
  });
});

describe("calcular: casos extras", () => {
  it("respeita precedência em expressão longa", () => {
    expect(calcular("2+3*4-6/2")).toBe(11);
  });

  it("calcula decimais dentro de parênteses", () => {
    expect(calcular("1.5*(2+0.5)")).toBe(3.75);
  });

  it("ignora espaços no meio da expressão", () => {
    expect(calcular("  ( 2 + 3 ) * 4  ")).toBe(20);
  });

  it("resolve subtrações com parênteses aninhados", () => {
    expect(calcular("10-(3-(2-1))")).toBe(8);
  });

  it("opera da esquerda para a direita na divisão", () => {
    expect(calcular("8/2/2")).toBe(2);
  });

  it("calcula duas multiplicações somadas", () => {
    expect(calcular("2*3+4*5")).toBe(26);
  });

  it("opera da esquerda para a direita na subtração", () => {
    expect(calcular("100-50-25")).toBe(25);
  });

  it("calcula três grupos de parênteses", () => {
    expect(calcular("(1+2)*(3+4)*(5+6)")).toBe(231);
  });

  it("calcula decimais menores que 1", () => {
    expect(calcular("0.5*0.5")).toBe(0.25);
  });

  it("aceita um único número", () => {
    expect(calcular("7")).toBe(7);
  });

  it("calcula parênteses seguidos de subtração", () => {
    expect(calcular("2*(3+4)-5")).toBe(9);
  });
});