// Primitive data types 


// 7 types : String, Number, Boolean, Null, Undefined, Symbol, BigInt

const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);          // false

const bigNumber = 3242543652n 

// Dynamically typed

// Reference type (Non primitive)

// Array, Objects, Functions

const heros = ["shaktiman", "naagraj", "doga"]

let myObj = {
    name: "Mohammad Vaqqas",
    age : 22
}

const myFunction = function() {
    console.log("hello world");
    
}


console.log(typeof isLoggedIn);         // to check the datatype

console.log(typeof myFunction);

