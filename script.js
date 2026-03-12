let botao = document.getElementById("btnAdicionar")
let input = document.getElementById("inputItem")
let lista = document.getElementById("lista")

botao.addEventListener("click", function () {

    let texto = input.value

    if (texto === "") {
        return
    }

    let item = document.createElement("li")

    item.textContent = texto

    item.classList.add("list-group-item")

    lista.appendChild(item)

    input.value = ""
})