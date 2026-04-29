const convertButton = document.querySelector(".convert-button")
const currencySelect = document.querySelector(".currency-select")

/*1º passo: Para achar o botão no HTML. Mapeou o botão, colocando uma class nele lá no html e chamando essa classe no queryselect e verificou se realmente ele tinha sido achado atraves do console.log("convertButton")*/

function convertValues(){   
    const inputCurrencyValue = document.querySelector(".input-currency").value
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert")//valor em real
    const currencyValueConverted = document.querySelector(".currency-value")//outras moedas

    console.log(currencySelect.value)
    
    const dolarToday = 5.2
    const euroToday = 6.2


    if (currencySelect.value == "dolar") {// Se o select estiver selecionado o valor de dolar, entre aqui
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency:"USD"
    }).format(inputCurrencyValue / dolarToday)
    }

    if (currencySelect.value == "euro") {
         currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
        style: "currency",
        currency:"EUR"
    }).format(inputCurrencyValue / euroToday)
    }

    currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(inputCurrencyValue)    
}

function changeCurrency() {
    const currencyName = document.getElementById("currency-name")
    const currencyImage = document.querySelector(".currency-img")


    if (currencySelect.value == "dolar") {
        currencyName.innerHTML = "Dolar americano"
        currencyImage.src = "./assets/estados-unidos (1) 1.png"
    }
    
    if (currencySelect.value == "euro") {
        currencyName.innerHTML = "Euro"
        currencyImage.src ="./assets/euro.png"
    }

    convertValues()
}
/*2º passo: Agora vou achar o click do botão adicionando um ouvinte de eventos: addEventListener. o objetivo de colocar o convertValues dentro do evento é que toda vez que o botão for clicado ele chamara a função. Antes desse segundo passo deve fazer a função que será acionada com o click do botão*/

convertButton.addEventListener("click", convertValues)               
currencySelect.addEventListener("change", changeCurrency)


/* Para saber se o javascript esta conectado com o html é só colocar console.log("funcionou?") e ir na pagina, clicar em f12, console e ver se aparece lá.*/