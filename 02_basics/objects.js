// singleton 
// Object.create        // another way of making object

// Object literals 

const mySym = Symbol("key1")

const JsUser = {
    name : "Vaqqas",
    //key : value
    "full name" : "Mohammad Vaqqas",        // can't access using dots (JsUser.full name) Invalid
    [mySym] : "mykey1",             // symbol should be written in []
    age : 22,
    location : "Hyd",
    email : "vaqqas@gmail.com",
    isLoggedIn : false,
    lastLoginDays : ["Monday", "Saturday"]
}        // making object 

console.log(JsUser.email)               // mostly used
console.log(JsUser["email"])


JsUser.email = "chatgpt.com"        // changes email value
// Object.freeze(JsUser)            // freezed object no change will be done in the object 

JsUser.greeting = function() {
    console.log("hello js user");
}

JsUser.greeting2 = function () {
    console.log(`Hello js user, ${this.name}`);  // to take values from an object we use this keyword 
}

 console.log(JsUser.greeting);       // undefined
console.log(JsUser.greeting());
console.log(JsUser.greeting2());
