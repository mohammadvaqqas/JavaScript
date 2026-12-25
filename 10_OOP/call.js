function SetUsername(username) {
    // complex DB call 
    this.username = username
    console.log('function Called')
}

function CreateUser (username, email, password) {
    SetUsername.call(this, username)          // without .call the function will not be called but it will stil not initialize username without this

    this.email = email
    this.password = password
}

const user = new CreateUser('Vaqqas', 'vaqqas@gmail.com', '123')
console.log(user)