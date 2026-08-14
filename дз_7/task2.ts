// ========== ЗАДАЧА 2 ==========

// Генерация массива из 5 случайных чисел
export function generateRandomArray5(): number[] {
  const arr: number[] = [];
  for (let i = 0; i < 5; i++) {
    arr.push(Math.floor(Math.random() * 101));
  }
  return arr;
}

// 1. Объединяет 2 массива без повторений
export function mergeUnique(arr1: number[], arr2: number[]): number[] {
  const combined = [...arr1, ...arr2];
  return [...new Set(combined)];
}

// 2. Возвращает общие элементы из двух массивов без повторений
export function commonElements(arr1: number[], arr2: number[]): number[] {
  const set2 = new Set(arr2);
  const common = arr1.filter(item => set2.has(item));
  return [...new Set(common)];
}

// 3. Возвращает элементы из 1 массива, которых нет во 2 массиве
export function elementsOnlyInFirst(arr1: number[], arr2: number[]): number[] {
  const set2 = new Set(arr2);
  return [...new Set(arr1.filter(item => !set2.has(item)))];
}

// Вспомогательная функция для вывода массивов
export function printArray(title: string, arr: number[]): void {
  console.log(`${title}: [${arr.join(", ")}]`);
}

// Демонстрация работы задачи 2
export function runTask2(): void {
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