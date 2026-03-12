let botao = document.getElementById("btnAdicionar")
let mensagem = document.getElementById("mensagem")

botao.addEventListener("click", function () {

    let nome = document.getElementById("inputTarefa");

    mensagem.textContent = "Seja bem-vindo " + nome.value + "!"

})