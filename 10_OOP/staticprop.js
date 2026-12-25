class User {
    constructor(username) {
        this.username = username
    }

    logMe() {
        console.log(`Username : ${this.username}`)
    }

    static createId() {             // static will invoke the access of instances 
        return `123`
    }
}

const user = new User('Vaqqas')
// console.log(user.createId())         // will not create id due to static method

class Teacher extends User {
    constructor(username, email) {
        super(username)
        this.email = email
    }
}

const user1 = new Teacher('Ali', 'ali@google.com')
user1.logMe()
console.log(user1.createId())           // user1 also can't access createId method due to static keyword
