
let display = document.getElementById("current-operand");

document.querySelector(".buttons").addEventListener("click", function (e) {

    if (e.target.tagName !== "BUTTON") return;

    let value = e.target.textContent;
    let current = display.textContent;

    // Clear
    if (value === "AC") {
        display.textContent = "0";
    }

    // Delete
    else if (value === "DEL") {
        display.textContent = current.slice(0, -1) || "0";
    }

    // Calculate
    else if (value === "=") {
        try {
            let expression = current
                .replace(/×/g, "*")
                .replace(/÷/g, "/")
                .replace(/−/g, "-");

            let result = eval(expression);

            display.textContent = Number.isFinite(result)
                ? String(Number(result.toFixed(10)))
                : "Error";
        }
        catch {
            display.textContent = "Error";
        }
    }

    // Positive / Negative
    else if (value === "+/-") {
        let number = Number(current);

        if (Number.isFinite(number)) {
            display.textContent = String(number * -1);
        }
    }

    // Percentage
    else if (value === "%") {
        let number = Number(current);

        if (Number.isFinite(number)) {
            display.textContent = String(number / 100);
        }
    }

    // Decimal
    else if (value === ".") {
        let lastNumber = current.split(/[+−×÷]/).pop();

        if (!lastNumber.includes(".")) {
            display.textContent += ".";
        }
    }

    // Operators
    else if (["+", "−", "×", "÷"].includes(value)) {

        if (current === "0" && value !== "−") return;

        if (["+", "−", "×", "÷"].includes(current.slice(-1))) {
            display.textContent = current.slice(0, -1) + value;
        } else {
            display.textContent += value;
        }
    }

    // Numbers
    else {
        if (current === "0" || current === "Error") {
            display.textContent = value;
        } else {
            display.textContent += value;
        }
    }

});



