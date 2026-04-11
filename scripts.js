const convertButton = document.querySelector(".convert-button") /*1º passo: Para achar o botão no HTML. Mapeou o botou e verificou se realmente ele tinha sido achado atraves do console.log("convertButton")*/

function convertValues(){
    const inputCurrencyValue = document.querySelector(".input-currency").value
    
    const dolarToday = 5.2

    const convertedValue = inputCurrencyValue / dolarToday

    console.log(convertedValue)
}
/*2º passo: Agora vou achar o click do botão adicionando um ouvinte de eventos: addEventListener. o objetivo de colocar o convertValues dentro do evento é que toda vez que o botão for clicado ele chamara a função*/

convertButton.addEventListener("click", convertValues)                


