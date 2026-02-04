
const botoes = document.querySelectorAll("button")
const numeros = ["0","1","2","3","4","5","6","7","8","9"]
const multiplicacao = document.getElementById("multiplicacao")
const divisao = document.getElementById("divisao")
const adicao = document.getElementById("adicao")
const subtracao = document.getElementById("subtracao")
const resultado = document.getElementById("resultado")
const apagar = document.getElementById("apagar")
const areaConta = document.getElementById("areaCalculo")
const operadores = [multiplicacao, divisao, subtracao, adicao]

let conta = ""

function atualizarDisplay(){
    areaConta.value = conta
}

apagar.addEventListener("click", apagarUltimo)
resultado.addEventListener("click", resultadoDaConta)


botoes.forEach(botao => {
  if (numeros.includes(botao.textContent.trim())) {
    botao.addEventListener("click", () => {
        adcNumeros(botao.textContent)
    })
  }
})

operadores.forEach(botao => {
    botao.addEventListener("click",() => {
        adcOperador(botao.textContent)
    })
})

function adcNumeros(numeroString){
    if (conta === "0" && numeroString === "0") return;

    conta += numeroString;
    atualizarDisplay();
}

function adcOperador(operador){
    let ultimoCaractere = conta.trim().slice(-1)

    if(conta.trim() === "" || !(numeros.includes(ultimoCaractere)))
        return
    
    if(operador === "÷"){
        conta += " / "
        atualizarDisplay()
        return
    }
    if(operador === "x"){
        conta += " * "
        atualizarDisplay()
        return
    }

    conta += " " + operador + " "
    atualizarDisplay()
}

function apagarUltimo(){
    conta = conta.slice(0, -1)
    atualizarDisplay()
}

function resultadoDaConta(){
    let ultimo = conta.trim().slice(-1)
    if(!numeros.includes(ultimo)){
        alert("Informe o número após o operador")
        return
    }
    let contaParaCalcular = conta
    let resultadoFinal = eval(contaParaCalcular)
    conta = resultadoFinal.toString()
    atualizarDisplay()
}
