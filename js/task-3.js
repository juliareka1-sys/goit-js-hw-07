const inputField = document.querySelector("#name-input");
const valueToAdd = document.querySelector("#name-output");

inputField.addEventListener("input", inputReader);

function inputReader(event) {

    const inputValue = event.target.value; 
    const trimmedValue = inputValue.trim();
    if (trimmedValue !== "") { 
        valueToAdd.textContent = trimmedValue;
    } else {
       valueToAdd.textContent = "Anonymous"
    }
};