let botao = document.getElementById("btnAdicionar")
let input = document.getElementById("inputItem")
let lista = document.getElementById("lista")
let mensagem = document.getElementById("mensagem")

botao.addEventListener("click", function () {

    let texto = input.value.trim()

    if (texto === "") {

        mensagem.textContent = "Insira Alguma Tarefa"
        mensagem.className = "alert alert-danger"
        return
    }

    let item = document.createElement("li")
    item.classList.add("list-group-item", "d-flex", "justify-content-between", "align-items-center")

    let checkbox = document.createElement("input")
    checkbox.type = "checkbox"
    checkbox.classList.add("form-check-input", "me-2")

    let span = document.createElement("span")
    span.textContent = texto

    checkbox.addEventListener("change", function(){

        if(checkbox.checked){
            span.style.textDecoration = "line-through"
            span.style.opacity = "0.6"

        } else {
            span.style.textDecoration = "none"
            span.style.opacity = "1"
        }

    })

    let btnExcluir = document.createElement("button")
    btnExcluir.textContent = "Remover"
    btnExcluir.classList.add("btn", "btn-danger", "btn-sm")

    btnExcluir.addEventListener("click", function(){
        item.remove()
    })

    let div = document.createElement("div")
    div.appendChild(checkbox)
    div.appendChild(span)

    item.appendChild(div)
    item.appendChild(btnExcluir)

    lista.appendChild(item)

    input.value = ""

    mensagem.textContent = "Tarefa Adicionada com Sucesso!"
    mensagem.className = "alert alert-success"

})