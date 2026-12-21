function tokenizar(texto) {
  return texto.match(/\d+(\.\d+)?|[+\-*/()]/g);
}

function precedencia(op) {
  if (op === "+" || op === "-") return 1;
  if (op === "*" || op === "/") return 2;
  return 0;
}

function converterParaPosfixa(tokens) {
  const saida = [];
  const pilha = [];

  for (const token of tokens) {
    if (!isNaN(token)) {
      saida.push(token);
    }

    if (["+", "-", "*", "/"].includes(token)) {
      while (
        pilha.length > 0 &&
        pilha[pilha.length - 1] !== "(" &&
        precedencia(pilha[pilha.length - 1]) >= precedencia(token)
      ) {
        saida.push(pilha.pop());
      }
      pilha.push(token);
    }

    if (token === "(") {
      pilha.push(token);
    }

    if (token === ")") {
      while (pilha[pilha.length - 1] !== "(") {
        saida.push(pilha.pop());
      }
      pilha.pop();
    }
  }

  while (pilha.length > 0) {
    saida.push(pilha.pop());
  }

  return saida;
}

function avaliar(tokens) {
  const pilha = [];

  for (const token of tokens) {
    if (!isNaN(token)) {
      pilha.push(parseFloat(token));
    } else {
      const b = pilha.pop();
      const a = pilha.pop();

      if (token === "/" && b === 0) {
        throw new Error("Divisão por zero");
      }

      if (token === "+") pilha.push(a + b);
      if (token === "-") pilha.push(a - b);
      if (token === "*") pilha.push(a * b);
      if (token === "/") pilha.push(a / b);
    }
  }

  return pilha[0];
}

if (typeof module !== "undefined") {
  module.exports = { tokenizar, converterParaPosfixa, avaliar };
}