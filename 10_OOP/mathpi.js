const descriptor = Object.getOwnPropertyDescriptor(Math, 'PI')
// console.log(descriptor)


// console.log(Math.PI)
Math.PI = 5         // this will not override the PI value 
// console.log(Math.PI)


const user = {
    name : 'Vaqqas',
    email : 'vaqqas@gmail.com',
    isAvailable : false
}

user.name = 'Ali'               // name will be changed
console.log(user.name)

console.log(Object.getOwnPropertyDescriptor(user, "name"))

Object.defineProperty(user, 'name', {
    writable : false                        // writable set to false
})

console.log(Object.getOwnPropertyDescriptor(user, "name"))

user.name = 'Vaqqas'                // name will not change 
console.log(user.name)
