// let myName = 'Vaqqas        '
// console.log(myName.length)


let myHeros = ['Thor', 'Spiderman']

let heroPower = {
    thor: 'hammer',
    spiderman: 'sling',
    
    getSpiderPower: function() {
        console.log(`Spidy power is ${this.spiderman}`)
    }
}

Object.prototype.vaqqas = function() {          // defining vaqqas method in all object
    console.log(`Vaqqas is present in all object`)
}

// heroPower.vaqqas()
// myHeros.vaqqas()



// inheritance 

const user = {
    name : 'Vaqqas',
    email : 'vaqqas@gmail.com'
}

const Teacher = {
    makeVideo : true
}

const TeachingSupport = {
    isAvailable : false
}

const TASupport = {
    makeAssignment : 'JS Assignment',
    fullTime : true,
    __proto__ : TeachingSupport         // inheriting TeachingSupport
}

Teacher.__proto__ = user    // inheriting user


// modern syntax
Object.setPrototypeOf(TeachingSupport, Teacher)     // Teaching support is inheriting properties of Teacher


let anotherUserName = "Mohammad Vaqqas      "
String.prototype.trueLength = function() {
    console.log(`${this}`)
    console.log(`True Length is : ${this.trim().length}`)
}

anotherUserName.trueLength()
'vaqqas'.trueLength()