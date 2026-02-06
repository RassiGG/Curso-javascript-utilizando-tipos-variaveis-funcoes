function palindromo(palavra) {
    const palavraLimpa = palavra.toLowerCase();
    const palavraReversa = palavraLimpa.split('').reverse().join('');
    return palavraLimpa === palavraReversa;
}

console.log(palindromo("arara")); // true
console.log(palindromo("banana")); // false