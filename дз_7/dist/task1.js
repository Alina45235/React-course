"use strict";
// ========== ЗАДАЧА 1 ==========
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateRandomArray = generateRandomArray;
exports.printArray = printArray;
exports.printEvenElements = printEvenElements;
exports.sumArray = sumArray;
exports.printMaxElement = printMaxElement;
exports.addElementAtIndex = addElementAtIndex;
exports.runTask1 = runTask1;
// Функция для генерации массива из 10 случайных чисел (от 0 до 100)
function generateRandomArray(size = 10) {
    const arr = [];
    for (let i = 0; i < size; i++) {
        arr.push(Math.floor(Math.random() * 101));
    }
    return arr;
}
// 1. Выводит массив на экран
function printArray(arr) {
    console.log("Массив:", arr.join(", "));
}
// 2. Выводит только четные элементы
function printEvenElements(arr) {
    const evenNumbers = arr.filter(num => num % 2 === 0);
    console.log("Четные элементы:", evenNumbers.join(", "));
}
// 3. Возвращает сумму всех элементов
function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}
// 4. Выводит элемент с максимальным значением
function printMaxElement(arr) {
    if (arr.length === 0) {
        console.log("Массив пуст");
        return;
    }
    const max = Math.max(...arr);
    console.log("Максимальный элемент:", max);
}
// 5. Добавляет элемент по индексу с проверкой
function addElementAtIndex(arr, index, value) {
    if (index >= 0 && index < arr.length && arr[index] !== undefined) {
        console.log(`❌ Элемент с индексом ${index} уже существует (значение: ${arr[index]})`);
    }
    else {
        if (index >= arr.length) {
            // Если индекс больше длины массива, добавляем в конец
            arr.push(value);
            console.log(`✅ Добавлен элемент ${value} в конец массива (индекс: ${arr.length - 1})`);
        }
        else if (index < 0) {
            console.log("❌ Индекс не может быть отрицательным");
        }
        else {
            arr[index] = value;
            console.log(`✅ Добавлен элемент ${value} по индексу ${index}`);
        }
    }
}
// Демонстрация работы задачи 1
function runTask1() {
    console.log("\n========== ЗАДАЧА 1 ==========");
    const myArray = generateRandomArray(10);
    printArray(myArray);
    printEvenElements(myArray);
    console.log("Сумма всех элементов:", sumArray(myArray));
    printMaxElement(myArray);
    console.log("\n--- Проверка добавления элементов ---");
    addElementAtIndex(myArray, 3, 999); // индекс существует
    addElementAtIndex(myArray, 15, 777); // индекс за пределами
    addElementAtIndex(myArray, 10, 555); // индекс в конец (если длина 10, то индекс 10 - новый)
    console.log("\nМассив после добавлений:");
    printArray(myArray);
}
