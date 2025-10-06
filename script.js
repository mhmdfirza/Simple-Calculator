let inputBox = document.getElementById("inputBox");
let buttons = document.querySelectorAll("button");
let clearButton = document.getElementById("clear");
let equalButton = document.getElementById("equal");

let string = "";
let arr = Array.from(buttons);

arr.forEach((button) => {
    button.addEventListener("click", (e) => {
        if (e.target.innerText === "AC") {
            string = "";
            inputBox.value = string;
        } else if (e.target.innerText === "DEL") {
            string = string.slice(0, -1);
            inputBox.value = string;
        } else if (e.target.innerText === "=") {
            try {
                string = eval(string);
                inputBox.value = string;
            } catch {
                inputBox.value = "Error";
            }
        } else {
            string += e.target.innerText;
            inputBox.value = string;
        }
    });
});