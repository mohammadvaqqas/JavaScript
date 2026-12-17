let score = "33"       // but if we convert "33ab" to number it will produce NaN (not a number)

console.log(typeof score);
console.log(typeof(score));

let scoreInNumber = Number(score)
console.log(typeof scoreInNumber);
 

// "33" => 33
// "33abc" => NaN 
// true => 1; false => 0

let isLoggedIn = 1

let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(booleanIsLoggedIn);


// "" => false
// "Vaqqas" => true

let someNumber = 33 

let stringNumber = String(someNumber)
console.log(stringNumber);
console.log(typeof stringNumber);


