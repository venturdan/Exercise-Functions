// 1 - Crie a função ligarDesligar, que ligue e desligue um motor de um carro.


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
module.exports = {
  ligarDesligar: typeof ligarDesligar === 'function' ? ligarDesligar : (() => {}),
  circleArea: typeof circleArea === 'function' ? circleArea : (() => {}),
  longestWord: typeof longestWord === 'function' ? longestWord : (() => {}),
};
