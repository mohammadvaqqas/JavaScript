class User {
    constructor(username) {
        this.username = username
    }

    logMe(){
        console.log(`Username is ${this.username}`)
    }
}

class Teacher extends User {
    constructor(username, email, password) {
        super(username)
        this.email = email
        this.password = password
    }

    addCourse() {
        console.log(`A new course was added by ${this.username}`)
    }
}

const user = new Teacher('Vaqqas', 'vaqqas@gmail.com', '123')

user.addCourse()
user.logMe()            // can access log me due to inheritance

const user1 = new User('Ali')
// user1.addCourse()           // can't access
user1.logMe()

console.log(user === user1)         // it will give false 
console.log(user instanceof Teacher)
console.log(user instanceof User)