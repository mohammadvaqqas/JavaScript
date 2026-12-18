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



// ******************Types of memory*****************

// stack (primitive), Heap (Non-primitive)

let myInstaName = "crispdecode"
let anotherInstaName = myInstaName
anotherInstaName = "Stick Plot"

// does not change the valuse of myInstaName bcz a copy of value is assigned to anotherInstaName

let userOne = {                    // userOne in stack
    name : "Mohammad Vaqqas",       // in Heap
    Email : "mohammad@gmail.com"    // in Heap
}

let userTwo = userOne           // reference will be given to the userTwo changes made in userTwo will refelect in userOne

// Heap given reference 
userTwo.name = "Ali"
console.log(userOne);
