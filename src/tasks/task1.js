/**
 * @param {string} word - Исходное слово
 * @param {string} ignoredCharacted - Игнорируемый символ
 * @returns {string} Новая строка без указанного символа
 * @description Формирование новой строки без указанного символа
 */
export function processWord(word, ignoredCharacted) {
  let result = "";

  if (word === null) {
    throw new Error("Некорректное слово");
  }

  if (ignoredCharacted === null) {
    throw new Error("Не указан игнорируемый символ");
  }

  if (!/^[а-яА-Яa-zA-Z]*$/.test(word)) {
    throw new Error("Слово содержит небуквенные символы");
  }

  // TODO
 
  
  /**let result = "";
  for (let ix = 0; ix < word.length + 1; ix++) {
    if (word[ix].toLowerCase !== ignoredCharacted.toLowerCase) {
      result += word[ix];
    }
  } */

  for(let ix =0; ix<word.length; ix++){
    if(word[ix].toLowerCase()!==ignoredCharacted.toLowerCase()){
      result +=word[ix];
    }
  }
  
  

  // TODO

  return result;
  }
