/*Задание 7

Дан массив. Нужно вывести в консоль количество чётных и нечётных элементов в массиве. Если в массиве есть нулевой элемент, то он учитывается и выводится отдельно. 

При выполнении задания необходимо учесть, что массив может содержать не только числа, но и, например, знаки, null и так далее. */

const arr = [1, 0, 2, 3, 4, 5, 8, 8, 0, "н"];
let evenNumber = 0;
let oddNumber = 0;
let zero = 0;
let notNumbers = 0;

for(let i = 0; i < arr.length; i++){
  if(arr[i] == 0){
    zero++;
  } else{
    if(arr[i] % 2 == 0){
      evenNumber++;
    } else if(arr[i] % 2 == 1){
      oddNumber++;
    } else {
      notNumbers++;
    }
  }
}

console.log(`Четных чисел ${evenNumber}`);//четные
console.log(`Нечетных чисел ${oddNumber}`);//нечетные
console.log(`Нулей ${zero}`);//ноль
console.log(`Не чисела${notNumbers}`);//не число
