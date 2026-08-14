"use strict";
// ========== ЗАДАЧА 2 ==========
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateRandomArray5 = generateRandomArray5;
exports.mergeUnique = mergeUnique;
exports.commonElements = commonElements;
exports.elementsOnlyInFirst = elementsOnlyInFirst;
exports.printArray = printArray;
exports.runTask2 = runTask2;
// Генерация массива из 5 случайных чисел
function generateRandomArray5() {
    const arr = [];
    for (let i = 0; i < 5; i++) {
        arr.push(Math.floor(Math.random() * 101));
    }
    return arr;
}
// 1. Объединяет 2 массива без повторений
function mergeUnique(arr1, arr2) {
    const combined = [...arr1, ...arr2];
    return [...new Set(combined)];
}
// 2. Возвращает общие элементы из двух массивов без повторений
function commonElements(arr1, arr2) {
    const set2 = new Set(arr2);
    const common = arr1.filter(item => set2.has(item));
    return [...new Set(common)];
}
// 3. Возвращает элементы из 1 массива, которых нет во 2 массиве
function elementsOnlyInFirst(arr1, arr2) {
    const set2 = new Set(arr2);
    return [...new Set(arr1.filter(item => !set2.has(item)))];
}
// Вспомогательная функция для вывода массивов
function printArray(title, arr) {
    console.log(`${title}: [${arr.join(", ")}]`);
}
// Демонстрация работы задачи 2
function runTask2() {
    console.log("\n========== ЗАДАЧА 2 ==========");
    const array1 = generateRandomArray5();
    const array2 = generateRandomArray5();
    printArray("Первый массив", array1);
    printArray("Второй массив", array2);
    const merged = mergeUnique(array1, array2);
    printArray("Объединение без повторений", merged);
    const common = commonElements(array1, array2);
    printArray("Общие элементы без повторений", common);
    const onlyInFirst = elementsOnlyInFirst(array1, array2);
    printArray("Элементы только из первого массива", onlyInFirst);
}
