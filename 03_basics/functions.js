// function definition

function sayMyName() {
    console.log("V");
    console.log("A");
    console.log("Q");
    console.log("Q");
    console.log("A");
    console.log("S");
}

// function reference/call/execution

// sayMyName()

function addTwoNumbers(number1, number2) {

    let result = number1 + number2
    return result 
    console.log("Vaqqas");      // nothing executes after return
    
}

const result = addTwoNumbers(3, 5)
// console.log("Result : ", result);       // will be undefined if fn. is not returning anything


function loginUserMessage(username) {
    return `${username} just logged in`
}

// console.log(loginUserMessage("Vaqqas"))     // if nothing is passed in parameter then it is undefined


function calculateCartPrice(...num1) {  // takes multiple arguments 
    return num1             // returns as an array
}

// console.log(calculateCartPrice(200, 300, 400, 500))


const user = {
    username : "Vaqqas",
    price : 199
}

function handleObject(anyobject) {
    console.log(`username is ${anyobject.username} and price is ${anyobject.price}`) 
}

handleObject(user)

const myNewArr = [200, 400, 500, 800]

function returnSecondValue(getArray) {
    return getArray[1]
}

console.log(returnSecondValue(myNewArr))