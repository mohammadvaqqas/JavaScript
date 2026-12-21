// ********* for in loop *****************8

// for object 
const myObject = {
    js : 'javascript',
    cpp : "c++",
    rb : 'ruby',
    swift: 'swift by apple'
}

for (const key in myObject) {
    // console.log(key)
    // console.log(myObject[key])
    // console.log(`${key} shortcut for ${myObject[key]}`)
}

// for array
const programming = ['js', 'rb', 'py', 'java', 'cpp']
for (const key in programming) {
    // console.log(programming[key])
}

// for map
const map = new Map()
map.set('IN', "India")
map.set('US', "United States of America")
map.set('FR', "France")

for (const key in map) {
    // console.log(key)        // will print nothing cz map is not iterable
}