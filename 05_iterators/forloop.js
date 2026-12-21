// *********** for ***************

for (let index = 0; index < 10; index++) {
    const element = index
    if (index == 5) {
        // console.log("5 is the best")
    }
    // console.log(element); 
}


// Nested loops 

for (let i = 0; i <= 10; i++) {
    // console.log(`Outer loop value : ${i}`)
    for (let j = 0; j < 10; j++) {
        // console.log(`Inner loop value ${j} and outer loop value ${i}`)
    }
}


// Array access using for loop

let myArray = ["flash", "batman", "superman"]
for (let index = 0; index < myArray.length; index++) {
    const element = myArray[index]
    // console.log(element)
}


// break and continue

for (let index = 1; index <= 20; index++) {
    if (index == 5) {
        console.log(`Detected 5`)
        break                           // breaks the loop
    }
    console.log(`Value of i is ${index}`)
}


for (let index = 1; index <= 20; index++) {
    if (index == 5) {
        console.log(`Detected 5`)
        continue                          // skips the current interation
    }
    console.log(`Value of i is ${index}`)
}