const notaprimeirobi = 8;
const notasegundobi = 6.3;
const notaterceirobi = 7;
const notaquartobi = 9.3;
let media = (notaprimeirobi +notasegundobi + notaterceirobi + notaquartobi) / 4;

if(media >= 7){
    media += media * 0.1;
}
console.log('A média é: ' + media.toFixed(2));