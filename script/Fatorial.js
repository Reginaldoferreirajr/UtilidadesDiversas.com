function limitar(input, max) {
  // Limita o valor para que não ultrapasse o número de dígitos
  if (input.value.length > max) {
    input.value = input.value.slice(0, max);
  }
}

function enviar() {
  let numero = document.querySelector("input").value;
  if (numero === "" || isNaN(numero) || numero < 0 || numero > 170) {
    alert("Inválido. Por favor, insira um número entre 0 e 170.");
    return;
  }
  let campo = document.getElementById("numFatorial");
  campo.innerHTML = numero;
  fatorial(numero);
  const ladoDireito = document.getElementById("divisaDois");
  ladoDireito.style.visibility = "visible";
}

function fatorial(numero) {
  let campoResultado = document.getElementById("resultadoFatorial");
  let fatorial = 1;

  for (let i = numero; i > 1; i--) {
    fatorial *= i;
  }

  limparCampo();
  campoResultado.innerHTML = fatorial;
}

function limparCampo() {
  numero = document.querySelector("input");
  numero.value = "";
}
