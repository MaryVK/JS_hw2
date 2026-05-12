// 1
function Function(num1, num2) {
    if(num1 < num2) {
        return -1;
    }
    else if(num1 > num2) {
        return 1;
    }
    else if(num1 === num2) {
        return 0;
    }
}

console.log(Function(23, 57));
console.log(Function(33, 7));
console.log(Function(9, 9));

// 2
function Factorial(num) {

    let result = 1;

    for(let i = 1; i <= num; i++) {
        result *= i;
    }
    return result;
}

console.log("Факториал числа 3: " + Factorial(3));
console.log("Факториал числа 5: " + Factorial(5));

// 3
function Number(a, b, c) {
    console.log("" + a + b + c);
    return;
}

Number(1, 4, 9);

// 4
function S(a, b = a) {
    console.log("Площадь: ");
    return a * b;
}

console.log(S(5, 2));
console.log(S(6));

// 5
function perfNum(num) {

    let sum = 0;

    for(let i = 1; i < num; i++) {
        if(num % i === 0) {
            sum += i;
        }
    }
    return sum === num;
}

perfNum(6);
perfNum(28);
perfNum(7);

// 6
function rangeNum(min, max) {

    for(let j = min; j <= max; j++) {
        if (perfNum(j)) {
            console.log(j + " - совершенное число");
        }
    }
}

rangeNum(5, 30);


// 7
function timeFunc(h, m, s) {

    if (m === undefined) {
       m = "00";
    }
    if (s === undefined) {
        s = "00";
    }

    console.log(h + ":" + m + ":" + s);
}

timeFunc(21);
timeFunc(12, 7);
timeFunc(9, 25, 30);

// 8

const secInHour = 3600;
const secInMin = 60;

function secFunc(h, m, s) {
    let sum = h * secInHour + m * secInMin + s;
    return sum;
}

console.log(secFunc(21, 35, 15) + " сек");

// 9
function secFunc2(s) {
    let hours = s / secInHour | 0;              // | 0 - убирает дробную часть
    let minutes = (s % secInHour) / 60 | 0;
    let seconds = s % 60;

    return hours + ":" + minutes + ":" + seconds;
}

console.log(secFunc2(77715));

// 10
function dateDiff(h1, m1, s1, h2, m2, s2) {
    
    let firstDate = secFunc(h1, m1, s1);
    let secondDate = secFunc(h2, m2, s2);

    let diff = firstDate - secondDate;

    if (diff < 0) {
        diff = -diff;
    }

    return secFunc2(diff);
}

console.log(dateDiff(21, 35, 15, 13, 20, 5));
            