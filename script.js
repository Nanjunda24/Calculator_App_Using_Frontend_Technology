let input = document.getElementById("input");
let buttons = document.querySelectorAll("button");

let string = "";

buttons.forEach(button => {
    button.addEventListener("click", function () {
        let value = this.innerText;

        if (value === "AC") {
            string = "";
            input.value = "";
        } 
        else if (value === "DEL") {
            string = string.slice(0, -1);
            input.value = string;
        } 
        else if (value === "=") {
            try {
                let result = eval(string);
                input.value = result;
                string = result.toString(); // IMPORTANT FIX
            } catch (error) {
                input.value = "Error";
                string = "";
            }
        } 
        else {
            string += value;
            input.value = string;
        }
    });
});