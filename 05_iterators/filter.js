// const coding = ['js', 'ruby', 'java', 'python', 'cpp']

// const values = coding.forEach( (item) => {
//     console.log(item)               // this will not store item in values 
//     return item                 // this will also not store item in values
// });


// console.log(values);



const myNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

const newNums = myNums.filter( (num) => num > 4 // {
   // return num > 4
// }
)            // we use implicit return but if we explicit then we should return the value 
// console.log(newNums)


// using for each 

const anotherNum = []

myNums.forEach( (num) => {
    if (num > 4) {
        anotherNum.push(num)
    }
})
// console.log(anotherNum)