// ========== ЗАДАЧА 3 ==========

// Функция преобразования двузначного числа в текстовый вид
export function numberToText(num: number): string {
  if (num < 10 || num > 99) {
    return "Ошибка: число должно быть двузначным (от 10 до 99)";
  }
  
  const units: string[] = [
    "", "один", "два", "три", "четыре", "пять",
    "шесть", "семь", "восемь", "девять"
  ];
  
  const unitsFemale: string[] = [
    "", "одна", "две", "три", "четыре", "пять",
    "шесть", "семь", "восемь", "девять"
  ];
  
  const teens: string[] = [
    "десять", "одиннадцать", "двенадцать", "тринадцать", "четырнадцать",
    "пятнадцать", "шестнадцать", "семнадцать", "восемнадцать", "девятнадцать"
  ];
  
  const tens: string[] = [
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
    } else {
      result += " " + units[unit];
    }
  }
  
  return result;
}

// Демонстрация работы задачи 3
export function runTask3(): void {
  console.log("\n========== ЗАДАЧА 3 ==========");
  
  const testNumbers: number[] = [10, 11, 15, 20, 21, 25, 33, 42, 57, 68, 74, 86, 99];
  
  for (const num of testNumbers) {
    console.log(`${num} -> ${numberToText(num)}`);
  }
  
  // Проверка на ошибку
  console.log("\nПроверка некорректного ввода:");
  console.log(`5 -> ${numberToText(5)}`);
  console.log(`100 -> ${numberToText(100)}`);
}