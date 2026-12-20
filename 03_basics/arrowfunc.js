const user = {
    username : "Vaqqas",
    price : 99,

    welcomeMessage : function() {
        // console.log(`${this.username} welcome to website`)
        // console.log(this)        // current context will be the object
        // this keyword is used for current context

    }
}

user.welcomeMessage()
user.username = "ali"           // context has been changed
user.welcomeMessage()

// console.log(this)       // current context is empty

function one() {
    let username = "Ali"
    // console.log(this)       // can do this 
    // console.log(this.username)      // can't do this 
}


one()


const func = () => {
    let username = "Vaqqas"
    console.log(this)       // gives empty object
    // console.log(this.username)      // still undefined
}

func()


const addTwo = (num1, num2) => {
    return num1 + num2
} 

console.log(addTwo(5, 2))


const addone = (num1, num2) => (num1 + num2)    // this is implicit return

console.log(addone(4, 2))

// ***** returning object

const func2 = () => ({user : "Vaqqas"})

console.log(func2())