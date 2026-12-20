

        // 1.1 Сложение трёх чисел
        const sumThree = (a, b, c) => a + b + c;
        console.log(sumThree(2, 3, 4));

        // 1.2 Проверка на отрицательное число
        const isNegative = num => num < 0;
        console.log(isNegative(-5));

        // 1.3 Умножение чисел
        const multiply = (a, b) => a * b;
        console.log(multiply(3, 4));

        // 1.4 Определение целого числа
        const isInteger = num => Number.isInteger(num);
        console.log(isInteger(5));

        // 1.5 Подсчет процента
        const percentage = (total, percent) => total * percent / 100;
        console.log(percentage(200, 10));

        // 2.1 Последний символ строки
        const lastChar = str => str.charAt(str.length - 1);
        console.log(lastChar('Hello'));

        // 2.2 Преобразование строки в нижний регистр
        const toLower = str => str.toLowerCase();
        console.log(toLower('HELLO'));

        // 2.3 Проверка вхождения подстроки
        const containsString = (str, subStr) => str.includes(subStr);
        console.log(containsString('Hello World', 'World'));

        // 2.4 Удвоение строки
        const repeatTwice = str => str + str;
        console.log(repeatTwice('Hi'));

        // 2.5 Удаление пробелов с начала и конца строки
        const trimSpaces = str => str.trim();
        console.log(trimSpaces('  Hello  '));

        // 3.1 Логическое «И НЕ»
        const andNot = (a, b) => a && !b;
        console.log(andNot(true, false));

        // 3.2 Проверка значения
        const isTrue = value => value === true;
        console.log(isTrue(true));

        // 3.3 Сравнение двух логических значений
        const isSame = (a, b) => a === b;
        console.log(isSame(true, false));

        // 3.4 Логическое исключающее «ИЛИ»
        const xor = (a, b) => a !== b;
        console.log(xor(true, false));

        // 3.5 Обратное значение
        const toggle = value => !value;
        console.log(toggle(true));

        // 4.1 Проверка существования свойства
        const hasKey = (obj, key) => key in obj;
        console.log(hasKey({name: 'Маша'}, 'name'));

        // 4.2 Получение всех ключей объекта
        const getKeys = obj => Object.keys(obj).join(', ');
        console.log(getKeys({name: 'Маша', age: 20}));

        // 4.3 Сравнение двух объектов
        const isEqual = (obj1, obj2) => {
            if (Object.keys(obj1).length !== Object.keys(obj2).length) {
                return false;
            }
            for (let key of Object.keys(obj1)) {
                if (!Object.keys(obj2).includes(key) || obj1[key] !== obj2[key]) {
                    return false;
                }
            }
            return true;
        };
        console.log(isEqual({age: 20}, {age: 20}));

        // 4.4 Удаление свойства из объекта
        const removeKey = (obj, key) => {
            delete obj[key];
            return obj;
        };
        console.log(removeKey({name: 'Маша', age: 20}, 'age'));

        // 4.5 Проверка значения свойства
        const isValueEqual = (obj, key, value) => key in obj && obj[key] === value;
        console.log(isValueEqual({age: 20}, 'age', 20));

        // 5.1 Создание массива из чисел
        const createArray = (start, end) => {
            let array = [];
            for (let i = start; i <= end; i++) {
                array.push(i);
            }
            return array;
        };
        console.log(createArray(1, 5));

        // 5.2 Проверка элемента в массиве
        const containsArray = (array, element) => array.includes(element);
        console.log(containsArray([10, 20, 30], 20));

        // 5.3 Длина массива
        const getLength = array => array.length;
        console.log(getLength([10, 20, 30]));

        // 5.4 Добавление элемента в конец массива
        const addToEnd = (array, element) => {
            array.push(element);
            return array;
        };
        console.log(addToEnd([10, 20], 30));

        // 5.5 Получение последнего элемента массива
        const getLastElement = array => array[array.length - 1];
        console.log(getLastElement([10, 20, 30]));

        // 6.1 Вывод всех элементов массива в консоль
        const logElements = array => {
            array.forEach(n => console.log(n));
        };
        console.log('6.1:');
        logElements([1, 2, 3]);

        // 6.2 Сумма чисел массива
        const sumArray = array => {
            let sum = 0;
            array.forEach(n => sum = sum + n);
            return sum;
        };
        console.log(sumArray([1, 2, 3]));

        // 6.3 Преобразование строк в верхний регистр
        const toUpperCase = array => {
            array.forEach(str => console.log(str.toUpperCase()));
        };
        console.log('6.3:');
        toUpperCase(['hello', 'world']);

        // 6.4 Подсчёт количества отрицательных чисел
        const countNegatives = array => {
            let count = 0;
            array.forEach(n => {
                if (n < 0) {
                    count++;
                }
            });
            return count;
        };
        console.log(countNegatives([-2, 3, -5, 0]));

        // 6.5 Проверка чётных чисел
        const logEven = array => {
            array.forEach(n => {
                if (n % 2 === 0) {
                    console.log(n);
                }
            });
        };
        console.log('6.5:');
        logEven([1, 2, 3, 4]);

        // 7.1 Квадраты чисел
        const squareNumbers = array => array.map(n => n ** 2);
        console.log(squareNumbers([1, 2, 3]));

        // 7.2 Удвоение элементов массива
        const doubleElements = array => array.map(n => n * 2);
        console.log(doubleElements([1, 2, 3]));

        // 7.3 Извлечение первых букв строк
        const getFirstLetters = array => array.map(str => str.charAt(0));
        console.log(getFirstLetters(['Hello', 'World']));

        // 7.4 Добавление префикса к строкам
        const addPrefix = (array, prefix) => array.map(str => prefix + str);
        console.log(addPrefix(['one', 'two'], 'JS-'));

        // 7.5 Приведение чисел к строкам
        const numbersToStrings = array => array.map(n => String(n));
        console.log(numbersToStrings([1, 2, 3]));
    