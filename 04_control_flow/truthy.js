const userEmail = "vaqqa@gmail.com"

if (userEmail) {
    console.log("Got the email.")
} else {
    console.log("didn't get the email")
}

// no comparison but still got the result 
// it happens due to truthy and falsy values 


/* --------------------------------------------------------
falsy values 
1. false
2. 0
3. -0
4. BigInt 0n
5. ""
6. null 
7. undefined
8. NaN

everthing else than this is truthy values 
truthy values 
1. "0"
2. "false"
3. " "
4. []
5. {}
6. function(){}
-----------------------------------------------------------*/

// check string 

if (userEmail.length === 0) {
    console.log("Array is empty.")
}

// check object 

const emptyobj = {}

if (Object.keys(emptyobj).length === 0) {
    console.log("Object is Empty.")
}



// ***** Nullish Coalescing Operator (??): null underfined********

let val1;
val1 = 5 ?? 10
// console.log(val1)
val1 = null ?? 10
// console.log(val1)
val1 = undefined ?? 15
// console.log(val1)
val1 = null ?? undefined
// console.log(val1)
val1 = undefined ?? null
// console.log(val1)
val1 = null ?? 10 ?? 20
// console.log(val1)


//********** Terniary operator **************

// condition ? true : false

// if condition true then true will executed else false will be executed

const price = 100
price <= 80 ? console.log("Less than 80") : console.log("more than 80")
