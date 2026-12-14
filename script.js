const LEFTBUTTONS = document.querySelectorAll(".leftButtons");
const RIGHTBUTTONS = document.querySelectorAll(".rightButtons");
let output = document.querySelector(".output");
let value = "";
output.innerHTML= value;

function tokenize(expression){
    let tokens = [];
    let currNum = "";
    for (let element of expression){
        if (/[0-9.]/.test(element)) {
            currNum=currNum+element;
        }
        else {
             if (currNum !== "") {
             tokens.push(Number(currNum));
             currNum = "";
             }

             tokens.push(element);
        }
    }

    if (currNum!=""){
        tokens.push(Number(currNum));
    }
    return tokens;
}

function calculate (a,b,operator){
    switch (operator) {
        case "+":
            return (a+b);
        case "-":
            return (a-b);
        case "*":
            return (a*b);
        case "%":
            return (a%b);
        case "/":
           if (b==0){
            console.log("Error, cannot divide by 0");
           }
           else {
            return (a/b);
           }
        default:
            break;
    }
}
function precedence (operator) {
    if (operator === "+" || operator === "-") return 1;
    if (operator === "/" || operator === "*" || operator==="%") return 2;
}

function validateTokens(tokens) {
    for (let i = 0; i < tokens.length; i++) {

        if (typeof tokens[i] === "string") {

            if (i === 0 || typeof tokens[i - 1] !== "number") {
                return false;
            }
        }
    }

    if (typeof tokens[tokens.length - 1] !== "number") {
        return false;
    }

    return true;
}

function evaluator(tokens) {
    let numbers = [];
    let operators = [];

    for (let token of tokens) {

        if (typeof token === "number") {
            numbers.push(token);
        }
        else {
            while (
                operators.length > 0 &&
                precedence(operators[operators.length - 1]) >= precedence(token)
            ) {
                let num2 = numbers.pop();
                let num1 = numbers.pop();

                let result = calculate(num1, num2, operators.pop());
                numbers.push(result);
            }

            operators.push(token);
        }
    }

    while (operators.length!=0){
        let num2 = numbers.pop();
        let num1 = numbers.pop();
        let result = calculate(num1, num2, operators.pop());
        numbers.push(result);
    }

    return numbers.pop();
}
for (let button of LEFTBUTTONS){
    button.addEventListener("click",(e)=> {
        if (button.id=="C")
        {
            output.innerHTML = "";
            value="";
        }

        else if (button.id=="remainder") {
            value=value+"%";
            output.innerHTML=value;
        }

        else if (button.id=="backSpace"){
            value=value.slice(0,-1)
            output.innerHTML=value;
        }

        else {
             value = value + button.innerHTML;
             output.innerHTML=value;
             
        }
    })
}

for (let buttons of RIGHTBUTTONS) {
    buttons.addEventListener("click",(e)=> {
        if (buttons.id=="divide"){
            value=value+"/";
            output.innerHTML = value;
        }
        else if (buttons.id=="multiply"){
             value=value+"*";
            output.innerHTML = value;
        }
        else if (buttons.id=="minus"){
             value=value+"-";
            output.innerHTML = value;
        }
        else if (buttons.id=="plus"){
             value=value+"+";
            output.innerHTML = value;
        }
        else if (buttons.id=="equalTo"){
            output.innerHTML = value;
            let tokens =  tokenize(value);
            if (!validateTokens(tokens)) {
                    output.innerHTML = "Error";
            return;
            }

            let result = evaluator(tokens);
            console.log(result);
            output.innerHTML=result;
        }
    })
}
