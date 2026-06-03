const BaseURL = "https://v6.exchangerate-api.com/v6/662e6cee3b16f11702533e97/latest";
const dropdowns = document.querySelectorAll(".select-container select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector('.from select');
const toCurr = document.querySelector('.to select');

for (let select of dropdowns) {
    for (code in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = code;
        newOption.value = code;
        if (select.name === "from" && code === "USD") {
            newOption.selected = "selected";
        } else if (select.name === "to" && code === "PKR") {
            newOption.selected = "selected";
        }
        select.append(newOption);
    } select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
} const updateFlag = (element) => {
    let Currcode = element.value;
    let Countrycode = countryList[Currcode];
    let newSrc = `https://flagsapi.com/${Countrycode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
};
btn.addEventListener("click", async(evt) => {
    evt.preventDefault();
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if (amtVal == "" || amtVal < 0) {
        amtVal = 1;
        amount.value = "1";
    }
    //const URL = `${BaseURL}/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase() }.json`;
    const URL = `${BaseURL}/${fromCurr.value}`;

    let response = await fetch(URL);
    //let data = await response.json();
    //console.log(data);
    let data = await response.json(); // This is the 'data' object you opened in your screenshot

    // 1. Target the conversion_rates object from your screenshot
    let rate = data.conversion_rates[toCurr.value];

    // 2. Multiply your input amount by that rate
    let finalAmount = (amtVal * rate).toFixed(2);

    // 3. Select the .msg element and display the result on screen
    let msg = document.querySelector(".msg");
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;

})