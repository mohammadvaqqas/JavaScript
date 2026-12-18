const score = 400
console.log(score);


const balance = new Number(100)
console.log(balance);

console.log(balance.toString().length);     // number converted to string
console.log(balance.toFixed(2))     // 2 digits after decimal

const otherNumber = 23.8966
console.log(otherNumber.toPrecision(3))     // gives precise values (round off) handle with care 

const hundreds = 1000000000
console.log(hundreds.toLocaleString('en-IN'))       // Puts commas in large number for readability


// ******************** Maths ***********************


console.log(Math)
console.log(Math.abs(-4))       // converts negetive into +ve
console.log(Math.round(4.6))    // round off
console.log(Math.ceil(4.2))     // takes ceil value
console.log(Math.floor(4.2))    // takes floor value
console.log(Math.min(1,2,3,4,5,6)); // gives min value in array
console.log(Math.max(1,2,3,4,5,6)); // gives max value in array

console.log(Math.random())      // generates random values b/w 0 & 1 (includes 0 and 1)

console.log((Math.random() * 10) + 1)     // min 1 and max 10
console.log(Math.floor(Math.random() * 10) + 1)

const min = 10
const max = 20

console.log(Math.floor(Math.random() * (max - min + 1)) + min)
