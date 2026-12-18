// array 

const myArr = [0, 1, 2, 3, 4, 5]        // resizable and can contain multiple data types
const myHeros = ["Thor", "Iron-man", "Hulk"]
const myArr1 = new Array(1, 2, 3, 4 ,5)

// console.log(myArr[0])

// Array methods 

myArr.push(6)       // adds number 
myArr.push(7)       
myArr.pop()         // removes number
// console.log(myArr)

myArr.unshift(9)    // Adds number in beginning
myArr.shift()       // removes number from beginning
// console.log(myArr)


// console.log(myArr.includes(9))      // checks for value containing returns boolean
// console.log(myArr.indexOf(3))

const newArr = myArr.join()         //converted in string after binding

// console.log(myArr)
// console.log(typeof myArr)
// console.log(newArr)
// console.log(typeof newArr)

// Slice and Splice 

// console.log("A ", myArr)

const myn1 = myArr.slice(1, 3)      // last range does not include and does not change the original array 

// console.log(myn1)
// console.log("B ", myArr)


// console.log("A ", myArr)

const myn2 = myArr.splice(1, 3)     // last range included and deletes the value from original array

// console.log(myn2)
// console.log("B ", myArr)

