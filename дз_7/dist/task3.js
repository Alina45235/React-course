"use strict";
// ========== ЗАДАЧА 3 ==========
Object.defineProperty(exports, "__esModule", { value: true });
exports.numberToText = numberToText;
exports.runTask3 = runTask3;
// Функция преобразования двузначного числа в текстовый вид
function numberToText(num) {
    if (num < 10 || num > 99) {
        return "Ошибка: число должно быть двузначным (от 10 до 99)";
    }
    const units = [
        "", "один", "два", "три", "четыре", "пять",
        "шесть", "семь", "восемь", "девять"
    ];
    const unitsFemale = [
        "", "одна", "две", "три", "четыре", "пять",
        "шесть", "семь", "восемь", "девять"
    ];
    const teens = [
        "десять", "одиннадцать", "двенадцать", "тринадцать", "четырнадцать",
        "пятнадцать", "шестнадцать", "семнадцать", "восемнадцать", "девятнадцать"
    ];
    const tens = [
        "", "", "двадцать", "тридцать", "сорок", "пятьдесят",
        "шестьдесят", "семьдесят", "восемьдесят", "девяносто"
    ];
    if (num >= 10 && num <= 19) {
        return teens[num - 10];
    }
    const ten = Math.floor(num / 10);
    const unit = num % 10;
    let result = tens[ten];
    if (unit > 0) {
        if (unit === 1 || unit === 2) {
            result += " " + unitsFemale[unit];
        }
        else {
            result += " " + units[unit];
        }
    }
    return result;
}
// Демонстрация работы задачи 3
function runTask3() {
    console.log("\n========== ЗАДАЧА 3 ==========");
    const testNumbers = [10, 11, 15, 20, 21, 25, 33, 42, 57, 68, 74, 86, 99];
    for (const num of testNumbers) {
        console.log(`${num} -> ${numberToText(num)}`);
    }
    // Проверка на ошибку
    console.log("\nПроверка некорректного ввода:");
    console.log(`5 -> ${numberToText(5)}`);
    console.log(`100 -> ${numberToText(100)}`);
}
