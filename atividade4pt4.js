function numeros(num1, num2, num3) {
    if (num1 > num2 && num1 > num3) {
        return `O número ${num1} é o maior.`;
    } else if(num2 > num1 && num2 > num3) {
        return `O número ${num2} é o maior.`;
    } else {
        return `O número ${num3} é o maior.`;
    }
}

console.log(numeros(5, 10, 3));
console.log(numeros(15, 7, 20));
