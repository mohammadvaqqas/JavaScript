class User {
    constructor (name, password) {
        this.name = name
        this.password = password
    }

    get password() {
        return this._password.toUpperCase()           // if i write this.password it will give error. hame koi new variable lena hoga kyuki value over ride ho rahi hai. aur get ka use hamesha set method ke sath hi hota hai without set, get error dega 
    }

    set password(value) {
        this._password = value           // here we should also use a different variable error : max call stack size exceeded 
    }
}

const user = new User('Vaqqas', 'abc')
console.log(user.password)