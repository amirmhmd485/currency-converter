//code 
const secondSelect = document.querySelector("#sel2");
const input = document.querySelector("input");
const result = document.querySelector(".result");
const inputSpan = document.querySelector("#input-value");
const resultSpan = document.querySelector("#result-value");
const select2Span = document.querySelector("#select2-value");



// fetching APi
async function fetchingApi(){
    let response = await fetch("https://api.currencyfreaks.com/v2.0/rates/latest?apikey=90e79c421377484cbc185406de38d8b0");
    let data = await response.json();
    return data;
}
fetchingApi().then((currency) => {
    return currency.rates;
}).then((currency) => {
    // for(let i = 0 ; i < Object.keys(currency).length ; i++){
    //     let option = document.createElement("option");
    //     option.innerHTML = Object.keys(currency)[i]
    //     if( i == 0){
    //         option.selected;
    //     }
    //     secondSelect.appendChild(option)
    // }

    // for(let i of Object.keys(currency)){
    //     let option = document.createElement("option");
    //     option.innerHTML = i;
    //     secondSelect.appendChild(option)
    // }

    for(let i in currency){
        let option = document.createElement("option");
        option.innerHTML = i;
        secondSelect.appendChild(option)
    }
    return currency;
}).then((currency) => {
    input.addEventListener("keyup" , function(e){
        result.innerHTML = (input.value * currency[secondSelect.value]).toFixed(2);
        inputSpan.innerHTML = input.value;
        resultSpan.innerHTML = result.innerHTML;
    });
    return currency;
}).then((currency) => {
    secondSelect.addEventListener("click" , function(e) {
        result.innerHTML = (input.value * currency[secondSelect.value]).toFixed(2);
        select2Span.innerHTML = secondSelect.value;
        resultSpan.innerHTML = result.innerHTML;
    })
}).catch((error) => {console.log(error)});