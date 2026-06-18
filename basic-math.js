function mathsOperations(operator, num1, num2) {
    let output = null;
    if (operator == '+') {
         output = num1 + num2; 
        return num1 + num2;

    } else if (operator == '-') {
         output = num1 - num2; 
    } else if (operator == '*') {
         output = num1 * num2; 
    } else if (operator == '/') {
        if (num2 == 0) {
            console.log("Denominator cannot be ZERO")
        } else {
             output = num1 / num2; 
        }

    } else {
        console.log("Invalid Operator provided")
    }

    return output;
}

let output = mathsOperations('+', 5,6);

console.log("returned value : ", output)

console.log("returned value : ", mathsOperations('+', 5,6));
console.log("returned value : ", mathsOperations('-', 5,6))

console.log("returned value : ", mathsOperations('*', 5,6))

console.log("returned value : ", mathsOperations('/', 5,6))

 