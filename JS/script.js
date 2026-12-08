
// =================================
// 1. ELEMENTOS DO HTML
// =================================

const currentValue = document.getElementById("current-value");
const previousValue = document.getElementById("previous-value");

const buttons = document.querySelector(".buttons");

const historyList = document.getElementById("history-list");
const clearHistoryButton = document.getElementById("clear-history");
const emptyHistory = document.getElementById("empty-history");


// =================================
// 2. VARIÁVEIS
// =================================

let currentInput = "0";

let firstOperand = null;
let operator = null;

let waitingForSecondOperand = false;


// =================================
// 3. ATUALIZAR O VISOR
// =================================

function updateDisplay() {

    currentValue.innerText = currentInput;

}


// =================================
// 4. ADICIONAR AO HISTÓRICO
// =================================

function addToHistory(expression, result) {

    const item = document.createElement("li");

    item.innerText = expression + " = " + result;

    historyList.prepend(item);

    // LIMITAR O HISTÓRICO A 10 OPERAÇÕES

    while (historyList.children.length > 10) {

        historyList.lastElementChild.remove();

    }

    emptyHistory.style.display = "none";

}


// =================================
// 5. LIMPAR HISTÓRICO
// =================================

clearHistoryButton.addEventListener("click", function() {

    historyList.innerHTML = "";

    emptyHistory.style.display = "block";

});


// =================================
// 6. FUNÇÃO DE CÁLCULO
// =================================

function calculate() {

    if (operator === null || firstOperand === null) {
        return;
    }

    const secondOperand = Number(currentInput);

    let result;

    switch (operator) {

        case "+":
            result = firstOperand + secondOperand;
            break;

        case "-":
            result = firstOperand - secondOperand;
            break;

        case "*":
            result = firstOperand * secondOperand;
            break;

        case "/":

            if (secondOperand === 0) {

                currentInput = "Erro";

                previousValue.innerText = "";

                firstOperand = null;
                operator = null;

                waitingForSecondOperand = true;

                updateDisplay();

                return;
            }

            result = firstOperand / secondOperand;

            break;

    }

    // GUARDAR A EXPRESSÃO

    const expression =
        firstOperand + " " + operator + " " + secondOperand;

    // FORMATAR RESULTADO

    currentInput = String(Number(result.toFixed(10)));

    // ADICIONAR AO HISTÓRICO

    addToHistory(expression, currentInput);

    // ATUALIZAR OPERAÇÃO ANTERIOR

    previousValue.innerText = expression + " =";

    // REINICIAR VARIÁVEIS

    firstOperand = null;
    operator = null;

    waitingForSecondOperand = true;

    updateDisplay();

}


// =================================
// 7. EVENTOS DOS BOTÕES
// =================================

buttons.addEventListener("click", function(event) {

    const button = event.target;

    // NÚMEROS

    if (button.dataset.number !== undefined) {

        const number = button.dataset.number;

        if (waitingForSecondOperand || currentInput === "Erro") {

            currentInput = number;

            waitingForSecondOperand = false;

        } else if (currentInput === "0") {

            currentInput = number;

        } else {

            currentInput += number;

        }

        updateDisplay();

    }


    // OPERAÇÕES MATEMÁTICAS

    if (button.dataset.operation !== undefined) {

        if (currentInput === "Erro") {
            return;
        }

        if (operator !== null && !waitingForSecondOperand) {

            calculate();

        }

        firstOperand = Number(currentInput);

        operator = button.dataset.operation;

        waitingForSecondOperand = true;

        previousValue.innerText = currentInput + " " + operator;

    }


    // CALCULAR

    if (button.dataset.action === "calculate") {

        calculate();

    }


    // LIMPAR CALCULADORA

    if (button.dataset.action === "clear") {

        currentInput = "0";

        firstOperand = null;
        operator = null;

        waitingForSecondOperand = false;

        previousValue.innerText = "";

        updateDisplay();

    }


    // APAGAR ÚLTIMO DÍGITO

    if (button.dataset.action === "delete") {

        if (waitingForSecondOperand) {
            return;
        }

        currentInput = currentInput.slice(0, -1);

        if (currentInput === "" || currentInput === "-") {

            currentInput = "0";

        }

        updateDisplay();

    }


    // NÚMEROS DECIMAIS

    if (button.dataset.action === "decimal") {

        if (waitingForSecondOperand || currentInput === "Erro") {

            currentInput = "0.";

            waitingForSecondOperand = false;

        } else if (!currentInput.includes(".")) {

            currentInput += ".";

        }

        updateDisplay();

    }


    // NÚMEROS NEGATIVOS E POSITIVOS

    if (button.dataset.action === "sign") {

        if (currentInput === "0" || currentInput === "Erro") {
            return;
        }

        if (currentInput.startsWith("-")) {

            currentInput = currentInput.slice(1);

        } else {

            currentInput = "-" + currentInput;

        }

        updateDisplay();

    }


    // PORCENTAGEM

    if (button.dataset.action === "percent") {

        if (currentInput === "Erro") {
            return;
        }

        currentInput = String(Number(currentInput) / 100);

        updateDisplay();

    }

});


// =================================
// 8. CONTROLE PELO TECLADO
// =================================

document.addEventListener("keydown", function(event) {

    const key = event.key;

    // NÚMEROS

    if (key >= "0" && key <= "9") {

        document.querySelector(
            `[data-number="${key}"]`
        ).click();

    }


    // OPERAÇÕES

    else if (["+", "-", "*", "/"].includes(key)) {

        document.querySelector(
            `[data-operation="${key}"]`
        ).click();

    }


    // CALCULAR

    else if (key === "Enter" || key === "=") {

        event.preventDefault();

        document.querySelector(
            '[data-action="calculate"]'
        ).click();

    }


    // APAGAR

    else if (key === "Backspace") {

        document.querySelector(
            '[data-action="delete"]'
        ).click();

    }


    // LIMPAR CALCULADORA

    else if (key === "Escape") {

        document.querySelector(
            '[data-action="clear"]'
        ).click();

    }


    // DECIMAL

    else if (key === "." || key === ",") {

        document.querySelector(
            '[data-action="decimal"]'
        ).click();

    }

});
