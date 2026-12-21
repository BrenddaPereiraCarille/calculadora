const visor = document.getElementById("visor");
const historico = document.getElementById("historico");
let expressao = "";

function calcular(texto) {
  return avaliar(converterParaPosfixa(tokenizar(texto)));
}

function atualizarVisor() {
  visor.textContent = expressao || "0";
}

function adicionarTecla(tecla) {
  expressao += tecla;
  atualizarVisor();
}

function limpar() {
  expressao = "";
  atualizarVisor();
}

function apagar() {
  expressao = expressao.slice(0, -1);
  atualizarVisor();
}

function registrarHistorico(conta, resultado) {
  const item = document.createElement("li");
  item.textContent = `${conta} = ${resultado}`;
  historico.prepend(item);
}

function fazerCalculo() {
  if (!expressao) return;

  try {
    const resultado = calcular(expressao);
    registrarHistorico(expressao, resultado);
    expressao = String(resultado);
  } catch (erro) {
    expressao = "";
    visor.textContent = erro.message;
    return;
  }

  atualizarVisor();
}

document.querySelectorAll("[data-tecla]").forEach((botao) => {
  botao.addEventListener("click", () => adicionarTecla(botao.dataset.tecla));
});

document.querySelector("[data-acao='limpar']").addEventListener("click", limpar);
document.querySelector("[data-acao='apagar']").addEventListener("click", apagar);
document.querySelector("[data-acao='calcular']").addEventListener("click", fazerCalculo);

document.addEventListener("keydown", (evento) => {
  const tecla = evento.key;

  if ("0123456789+-*/().".includes(tecla)) {
    adicionarTecla(tecla);
  } else if (tecla === "Enter" || tecla === "=") {
    evento.preventDefault();
    fazerCalculo();
  } else if (tecla === "Backspace") {
    apagar();
  } else if (tecla === "Escape") {
    limpar();
  }
});