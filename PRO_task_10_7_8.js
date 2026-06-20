/*Задание 8

Создайте произвольный массив Map. Получите его ключи и выведите в консоль все значения в виде «Ключ — Х, значение — Y».*/
let myMap = new Map();
myMap.set("Tamara", 30);
myMap.set("Natasha", 55);
myMap.set("Masha", 27);

for (let name of myMap.keys()){
  console.log(`Ключ - ${name}, значение - ${myMap.get(name)}`);
}