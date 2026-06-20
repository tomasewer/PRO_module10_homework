/*Задание 3
Дана строка. Необходимо вывести в консоль перевёрнутый вариант. Например, "Hello" -> "olleH".
*/

const string = "Hello";
let step1 = string.split(""); //разбили строку на символы
let step2 = step1.reverse("");//переворачиваем массив
let step3 = step2.join("");//собираем в строку
console.log(step3);


