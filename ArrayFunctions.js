// Find Maximum in an Array
function findMax(arr) {
    return Math.max(...arr);
}

// Find Minimum in an Array
function findMin(arr) {
    return Math.min(...arr);
}

// Sum of Array Elements
function sumArray(arr) {
    return arr.reduce((total, num) => total + num, 0);
}

//Filtrer les nombres pairs
let numbers = [1, 2, 3, 4, 5, 6];

function isEven(num) {
    return num % 2 === 0;
}

let evenNumbers = filterArray(numbers, isEven);

