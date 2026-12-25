const user = {
    username: "Vaqqas",
    loginCount: 8,
    signedIn: true,
    getUserDetails: function() {
        // console.log("Got user details from database")
        // console.log(`Username: ${this.username}`)       //this used for current context (ye poora object jo user me stored hai)
    }
}

// this is object literal 
// console.log(user.username)
// console.log(user.getUserDetails())

// constructor function
// new is constructor function
// const promiseOne = new Promise()

function User(username, loginCount, isLoggedIn){
    this.username = username
    this.loginCount = loginCount
    this.isLoggedIn = isLoggedIn

    // return this          // likho ya na likho baat brabar hai 
}

// const userOne = User('Vaqqas', 12, true)        
// const userTwo = User('Ali', 11, false)

// userTwo will over write the value of userOne that's why we use new keyword

const userOne = new User('Vaqqas', 12, true)        
const userTwo = new User('Ali', 11, false)
console.log(userOne);
console.log(userTwo)
