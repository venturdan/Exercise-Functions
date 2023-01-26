// 1 - Crie a função ligarDesligar, que ligue e desligue um motor de um carro.
const ligarDesligar = (status) => {
  let novoStatus;
  if (status === 'ligado') {
    novoStatus = 'desligado';
    console.log('O motor está desligado');
  } else {
    novoStatus = 'ligado';
    console.log('O motor está ligado');
  }
  return novoStatus;
};
// 2 - Crie a função circleArea, que calcule a área de um círculo.
function circleArea(radius) {
  const PI = 3.14;
  if (typeof radius !== 'number') {
    return 'O parâmetro radius deve ser um número';
  }
  let area = PI * (radius * radius);
  return `Essa é a área do círculo: ${area}`;
}
// 3 - Crie a função longestWord, que receba uma frase como parâmetro e retorne a maior palavra da frase.
// Não modifique as linhas abaixo
function longestWord(frase) {
  let words = frase.split(' ');
  // eslint-disable-next-line no-shadow
  let longestWord = '';
  for (let word of words) {
    if (word.length > longestWord.length) {
      longestWord = word;
    }
  }
  return longestWord;
}

console.log(longestWord('Antônio foi ao banheiro e não sabemos o que aconteceu'));
console.log(longestWord('Eu estudo na Trybe com muita dedicação'));

module.exports = {
  ligarDesligar: typeof ligarDesligar === 'function' ? ligarDesligar : (() => {}),
  circleArea: typeof circleArea === 'function' ? circleArea : (() => {}),
  longestWord: typeof longestWord === 'function' ? longestWord : (() => {}),
};
