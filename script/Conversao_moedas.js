function enviar() {
  const operacao = document.getElementById("operacao").value;
  const valor = parseFloat(document.getElementById("valor").value);

  if (isNaN(valor) || valor <= 0 || valor === "") {
    alert("Por favor, insira um valor válido.");
    return;
  }

  let resultado;
  if (operacao === "dolar_real") {
    resultado = conversao_dolar_real(valor);
  } else {
    resultado = conversao_real_dolar(valor);
  }

  // Mostra o resultado e esconde a mensagem padrão
  const ladoDireito = document.getElementById("textoAviso");
  ladoDireito.style.display = "none";

  const tituloDireito = document.getElementById("tituloDireito");
  tituloDireito.textContent = "Seu resultado:";

  const conteudoDireito = document.getElementById("resultadosConv");
  conteudoDireito.style.display = "flex";
  limparCampo();
}

function conversao_dolar_real(dolar) {
  const resultado1 = dolar * 5.42;
  let resu = `${dolar} Dólares equivalem aproximadamente a ${resultado1.toFixed(2)} Reais`;
  conv.innerHTML = resu;
}

function conversao_real_dolar(real) {
  const resultado2 = real * 0.18;
  let resu = `${real} Reais equivalem aproximadamente a ${resultado2.toFixed(2)} Dólares`;
  conv.innerHTML = resu;

}

function limparCampo() {
  valor.value = "";
}
