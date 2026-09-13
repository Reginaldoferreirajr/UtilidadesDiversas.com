function limitar(input, max) {
  // Limita o valor para que não ultrapasse o número de dígitos
  if (input.value.length > max) {
    input.value = input.value.slice(0, max);
  }
}

function enviar() {
  let numero = document.querySelector("input").value;
  if (numero === "" || isNaN(numero)) {
    alert("Inválido. Por favor, insira um número.");
    return; // Sai da função se o input for inválido
  }
  let campos = document.querySelectorAll(".numero");
  campos.forEach((campo) => {
    campo.innerHTML = numero;
  });
  tabuada(numero);
  const tabela = document.querySelector("table");
  tabela.style.visibility = "visible";
}
function tabuada(numero) {
  let resultados = document.querySelectorAll(".resultado");

  for (let i = 1; i <= 10; i++) {
    if (i <= resultados.length) {
      resultados[i - 1].innerHTML = numero * i;
    }
  }
  limparCampo();
}
function limparCampo() {
  numero = document.querySelector("input");
  numero.value = "";
}
