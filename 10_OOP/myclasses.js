// ES6 

// class User {
//     constructor(username, email, password) {
//         this.username = username
//         this.email = email
//         this.password = password
//     }

//     encryptPassword() {
//         return `${this.password}abc`
//     }

//     changeUsername () {
//         return `${this.username.toUpperCase()}`
//     }
// }


// const user = new User('Vaqqas', 'vaqqas@gmail.com', '123')
// console.log(user.encryptPassword())
// console.log(user.changeUsername())


// behind the scene

function User (username, email, password) {
    this.username = username
    this.email = email
    this.password = password
}

User.prototype.encryptPassword = function() {
    return `${this.password}abc`
}

User.prototype.changeUsername = function() {
    return `${this.username.toUpperCase()}`
}

const user1 = new User('Ali', 'Ali@gmail.com', '123')
console.log(user1.encryptPassword())
console.log(user1.changeUsername())