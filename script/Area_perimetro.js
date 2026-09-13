function limitar(input, max) {
  // Limita o valor para que não ultrapasse o número de dígitos
  if (input.value.length > max) {
    input.value = input.value.slice(0, max);
  }
}
function enviar() {
  let largura = document.getElementById("largura").value;
  let altura = document.getElementById("altura").value;
  largura = parseFloat(largura);
  altura = parseFloat(altura);
  if (largura === "" || isNaN(largura) || altura === "" || isNaN(altura)) {
    alert("Inválido. Por favor, insira dados válidos.");
    return; // Sai da função se o input for inválido
  }
  let resultado;
  resultado = areaPerimetro(largura, altura);

  const ladoDireito = document.getElementById("textoAviso");
  ladoDireito.style.display = "none";

  const tituloDireito = document.getElementById("tituloDireito");
  tituloDireito.textContent = "Seu resultado:";

  const conteudoDireito = document.getElementById("resultadosAr");
  conteudoDireito.style.display = "flex";

  limparCampo();
}

function areaPerimetro(largura, altura) {
  let area = largura * altura;
  let perimetro = 2 * (largura + altura);
  let resu = `Área: ${area} M² <br><br>Perímetro: ${perimetro} M`;
  areaR.innerHTML = resu;
}

function limparCampo() {
  document.getElementById("largura").value = "";
  document.getElementById("altura").value = "";
}
