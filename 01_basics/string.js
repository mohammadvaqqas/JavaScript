const name = "Mohammad Vaqqas"
// another way of decalaring string
// const name = new String("Vaqqas")  stored in key value pairs
const repoCount = 13

// console.log(name + repoCount + "Done") // outdated way to add strings

// use backticks 

// console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);


// console.log(name[0])

// Methods*********************************

// console.log(name.length)
// console.log(name.toUpperCase())
// console.log(name.charAt(2))
// console.log(name.indexOf('s'))

const newName = name.substring(0, 4)    // excludes 4th char. does not take negative values.
// console.log(newName)


const anotherName = name.slice(-4, 4)  // takes negative values.
// console.log(anotherName);

const otherName = "    Vaqqas    "
console.log(otherName.trim()); // removes white spaces

const url = "https://vaqqas.com/mohammad%20vaqqqas"

console.log(url.replace('%20', '-'))
 // replaces '%20' with '-'

console.log(url.includes('mohammad'));
// checks for keywords string contains

console.log(name.split(' '));
