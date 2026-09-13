function limitar(input, max) {
  // Limita o valor para que não ultrapasse o número de dígitos
  if (input.value.length > max) {
    input.value = input.value.slice(0, max);
  }
}
function enviar() {
  let peso = document.getElementById("peso").value;
  let altura = document.getElementById("altura").value;
  if (
    peso === "" ||
    isNaN(peso) ||
    altura === "" ||
    isNaN(altura) ||
    altura >= 3 ||
    peso >= 600
  ) {
    alert("Inválido. Por favor, insira dados válidos.");
    return; // Sai da função se o input for inválido
  }
  imc(peso, altura);
  const ladoDireito = document.getElementById("tabelaImc");
  ladoDireito.style.display = "none";
  const tituloDireito = document.getElementById("tituloDireito");
  tituloDireito.textContent = "Seu resultado:";
  const conteudoDireito = document.getElementById("resultadosImc");
  conteudoDireito.style.display = "flex";
}
function imc(peso, altura) {
  let imc = peso / altura ** 2;
  let resultadoImc = document.getElementById("resultadoImc");
  resultadoImc.innerHTML = imc.toFixed(1);
  let classificacaoImc = document.getElementById("classificacaoImc");

  if (imc > 40) {
    classificacaoImc.innerHTML = "Obesidade grau 3*";
  } else if (imc >= 35) {
    classificacaoImc.innerHTML = "Obesidade grau 2*";
  } else if (imc >= 30) {
    classificacaoImc.innerHTML = "Obesidade grau 1*";
  } else if (imc >= 25) {
    classificacaoImc.innerHTML = "Acima do peso*";
  } else if (imc >= 18.5) {
    classificacaoImc.innerHTML = "Peso normal*";
  } else if (imc >= 17) {
    classificacaoImc.innerHTML = "Abaixo do peso*";
  } else {
    classificacaoImc.innerHTML = "Muito abaixo do peso*";
  }
  limparCampo();
}

function limparCampo() {
  peso.value = "";
  altura.value = "";
}
