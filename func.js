function reverseStr(string) {
    return string.split("").reverse().join("")
    
}
console.log(reverseStr("hello"))

/*2*/
 function countCharac(str) {
    return str.length
    
 }
 console.log(countCharac("hello"))
 console.log(countCharac("bonjour"))
 
 
 /*3*/
 function capitalize(str) {
    return str.split(" ").map(mot => {
        return mot [0].toUpperCase() + mot.slice(1)
    }).joins(" ")
    

 }
 console.log(capitalize("hello world"))

 /*4*/
function findMax(numbers) {
    let max = numbers[0]; 
    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] > max) {
            max = numbers[i]; 
        }
    }
    return max;
}

console.log(findMax([3, 1, 9, 2, 7]))

/*5*/


function Arrays(numbers) {
    let total = 0;
    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }
    return total;
}
console.log(Arrays([1, 2, 3, 4, 5]))

/*  6 */
function filterArray(numbers, condition) {
    let result = [];
    for (let i = 0; i < numbers.length; i++) {
        if (condition(numbers[i])) {
            result.push(numbers[i]); 
        }
    }
    return result;
}
console.log(filterArray([1, 2, 3, 4, 5, 6], nombre => nombre > 3))

/*   7    */


function factorial(n) {
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i; 
    }
    return result;
}

console.log(factorial(5))



/*     8    */

function isPrime(n) {
    if (n <= 1) return false; 
    for (let i = 2; i < n; i++) {
        if (n % i === 0) return false; 
    }
    return true;
}

console.log(isPrime(2))


/*  9  */

function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(5))
