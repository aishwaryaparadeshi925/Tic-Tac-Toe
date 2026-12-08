let inp1 = document.querySelector("#num1")
let inp2 = document.querySelector("#num2")

let add = document.querySelector("#add")
let sub = document.querySelector("#sub")
let mul = document.querySelector("#mul")
let div = document.querySelector("#div")
let clr = document.querySelector("#clear")

let result = document.querySelector("#result")

add.onclick = function () {
    result.innerText = Number(inp1.value) + Number(inp2.value)
}

sub.onclick = function () {
    result.innerText = Number(inp1.value) - Number(inp2.value)
}

mul.onclick = function () {
    result.innerText = Number(inp1.value) * Number(inp2.value)
}

div.onclick = function () {
    result.innerText = Number(inp1.value) / Number(inp2.value)
}

clr.onclick = function () {
    inp1.value = ""
    inp2.value = ""
    result.innerText = ""
}