function calcularidade(idade) {
   if(idade >= 18) {
       return "Você é maior de idade.";
   } else {
       return "Você é menor de idade.";
   }
}

console.log(calcularidade(20)); // Você é maior de idade.
console.log(calcularidade(16)); // Você é menor de idade.