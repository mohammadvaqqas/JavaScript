const myNumber = [1, 2, 3, 4, 5 , 6, 7, 8, 9, 10]

// const newNums = myNumber.map( (num) => num + 10)


const newNums = myNumber
                        .map( (num) => num * 10)       // first this will be executed 
                        .map( (num) => num + 1)     // then this will be executed

console.log(newNums)


const Nums = myNumber
                    .map( (num) => num * 10)       // first this will be executed 
                    .map( (num) => num + 1)     // then this will be executed
                    .filter ( (num) => num < 30)
                    .reduce ( (acc, currval) => {
                        return acc + currval
                    }, 0)
console.log(Nums)