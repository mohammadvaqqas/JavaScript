const marvelHeros = ["Thor", "SpiderMan", "IronMan"]
const dcHeros = ["SuperMan", "AquaMan", "Flash"]

// marvelHeros.push(dcHeros)       // insert dcHeros as an element (Array inside Array)

// console.log(marvelHeros)

const allHeros = marvelHeros.concat(dcHeros)
// console.log(allHeros)           // adds both array and creates new one 

const allNewHeros = [...marvelHeros, ...dcHeros]    // same as concat
// console.log(allNewHeros)

const anotherArr = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]

const realAnotherArr = anotherArr.flat(Infinity)
// console.log(realAnotherArr)

console.log(Array.isArray("Vaqqas"))    // checks for array returns boolean
console.log(Array.from("Vaqqas"))   // coverts value into an array
console.log(Array.from({name: "Vaqqas"}))       // returns empty array due to key and value don't know which to convert into an array

let score1 = 100
let score2 = 200 
let score3 = 300

console.log(Array.of(score1, score2, score3))   // converts into an array