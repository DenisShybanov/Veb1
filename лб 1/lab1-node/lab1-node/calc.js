const [,, op, a, b] = process.argv;
const num1 = Number(a);
const num2 = Number(b);

let result;

switch(op) {
    case 'add': result = num1 + num2; break;
    case 'sub': result = num1 - num2; break;
    case 'mul': result = num1 * num2; break;
    case 'div': result = num1 / num2; break;
}

console.log(`Result = ${result}`);