let botao = document.getElementById("btnAdicionar")
let input = document.getElementById("inputItem")
let lista = document.getElementById("lista")
let mensagem = document.getElementById("mensagem")

botao.addEventListener("click", function () {

    let texto = input.value.trim()

    if (texto === "") {

        mensagem.textContent = "Insira Alguma Coisa"
        mensagem.className = "alert alert-danger"

        return
    }

    let item = document.createElement("li")

    item.textContent = texto
    
    let btnExcluir = document.createElement("button")
    btnExcluir.classList.add("btn", "btn-danger", "btn-sm")
    btnExcluir.innerText = "Excluir"

    btnExcluir.addEventListener("click", function(){
        item.remove()
    })

    item.appendChild(btnExcluir)

   item.classList.add("list-group-item", "d-flex", "justify-content-between", "align-items-center")

    lista.appendChild(item)

    input.value = ""

    mensagem.textContent = "Item Adicionado com Sucesso!"
    mensagem.className = "alert alert-success"
})