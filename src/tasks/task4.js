/**
 * @param {string} word - Слово для проверки
 * @returns {boolean} - Итог проверки
 * @description Проверка слова на палиндром
 */
  export function isPalindrome(word) {
  let result = "";
  if (word === null) {
    throw new Error("Пользователь отменил ввод");
  }

  if (word.includes(" ")) {
    throw new Error("Введено несколько слов");
  }

  if (!/^[а-яА-Яa-zA-Z]*$/.test(word)) {
    throw new Error("Некорректные входные данные");
  }
  let smallword = word.toLowerCase;

  /**let count1 = 0;
  let count2 = smallword.length;
  let isPal = 0;
  while (count1 < count2) {
    if (smallword[count1] === smallword[count2]) {
      count1++;
      count2--;
      isPal = true;
    } else {
      isPal = false;
      break;
    }
  }

  if (isPal === false) {
    result = word + " - не палиндром";
  } else {
    result = word + " - палиндром";
  }

  if (word.length === 1) {
    result = word + " - не палиндром";
  }*/
 let wordLowered = word.toLowerCase();
  let count1 = 0;
  let count2 = wordLowered.length - 1;
  let isPal = true;

  while (count1 < count2) {
    if (wordLowered[count1] === wordLowered[count2]) {
      count1++;
      count2--;
    } else {
      isPal = false;
      break;
    }
  }
  if (word.length === 1) {
    isPal = false;
  }

  return word + (isPal ? " - палиндром" : " - не палиндром");
}
   
