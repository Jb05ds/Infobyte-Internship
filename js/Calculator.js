let calculation = "";

let openBrackets = 0;

    function updateDisplay(event) {
        const button = event.target;
        if (!button.matches("button")) return;

        const value = button.dataset.value;
        const action = button.dataset.action;
        const lastChar = calculation[calculation.length - 1];
        const operators = ["+", "-", "*", "/", "%"];

        if(action === "clear") {
            calculation = "";
            openBrackets = 0;
            document.querySelector(".js-display").innerHTML = calculation;
            document.querySelector(".js-answer").innerHTML = calculation;
            return;
        }

        if(action === "equals") {
            const tokens = tokenization(calculation);
            const result = evaluator(tokens);
            calculation = String(result);
            document.querySelector(".js-answer").innerHTML = calculation;
            return;
        }


        if (calculation === "" && operators.includes(value)) {
            return;
        }

        if (operators.includes(lastChar) && operators.includes(value)) {
            return;
        }

        if (lastChar === "." && value === ".") {
            return;
        }

        if (value === "("){
            openBrackets += 1;
        }

        if (value === ")"){
            if (openBrackets <= 0){
                return;
            } else {
            openBrackets -= 1;
            }
        }

        if(value) {
            calculation += value
        }

    document.querySelector(".js-display").innerHTML = calculation;
    }

function tokenization(calculation) {
    const numbers = ["0","1","2","3","4","5","6","7","8","9", "."];
    const operators = ["+", "-", "*", "/", "%"];
    const brackets = ["(", ")"];

    let currentNumber = "";
    const tokens = [];

        for (let i = 0; i < calculation.length; i++) {
            const calcu = calculation[i]
            if (numbers.includes(calcu)){
                currentNumber += calcu
            } else if (operators.includes(calcu)){
                if (currentNumber){
                    tokens.push(currentNumber)
                    currentNumber = "";
                    tokens.push(calcu)
                } else {
                    tokens.push(calcu)
                }
            } else if (brackets.includes(calcu)){
                if (currentNumber) tokens.push(currentNumber);
                currentNumber = "";
                tokens.push(calcu);
            }

            
        }
        if (currentNumber){
        tokens.push(currentNumber)
        }
        return tokens
    }

    function evaluator(tokens) {
        const numbers = ["0","1","2","3","4","5","6","7","8","9","."]; 
        const operators = ["+", "-", "*", "/", "%"];
        const precedence = {
            "+": 1,
            "-": 1,
            "*": 2,
            "/": 2,
            "%": 2,
        }

        let value = [];
        let operator = [];

    tokens.forEach((token) => {
        if (!isNaN(token)){
            value.push(Number(token))
        } else if (token === "("){
            operator.push(token)
        } else if (token === ")"){
            while (operator[operator.length - 1] !== (   "(")){
                const op = operator.pop()
                const right = value.pop()
                const left = value.pop()
                value.push(applyOperator(left, right, op))
            }
            operator.pop()

        } else if (operators.includes(token)){
            
        while ( operator.length > 0 &&
            operator[operator.length - 1] !== "(" &&
            precedence[operator[operator.length - 1]] >= precedence[token]){

            const top = operator.pop();
            const right = value.pop();
            const left = value.pop();
            const result = applyOperator(left, right, top)
            value.push(result);
            }
            operator.push(token);
            }
    })
    while (operator.length > 0) {
        const op = operator.pop();
        const right = value.pop();
        const left = value.pop();
        value.push(applyOperator(left, right, op));
    }
    return value[0];
}
function applyOperator(left, right, op){
    if (op === "+") return left + right
    else if (op === "-") return left - right
    else if (op === "*") return left * right
    else if (op === "/") return left / right
    else if (op === "%") return left % right
}

document.querySelector(".js-calculator").addEventListener('click', updateDisplay)