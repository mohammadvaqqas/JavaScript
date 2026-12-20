var c = 300
let a = 300

if (true) {
    let a = 10
    const b = 20
    var c = 30
    // console.log("Inner : ", a) // a = 10 will be printed
}


// console.log(a)      // a = 300 will be printed
// console.log(b)      // error not defined outside block
// console.log(c)      // c = 30 will be printed that's why better not to use var in modern JS


function one() {
    const username = "Vaqqas"
    
    // it's like parent children relation children can take but parent can't

    function two() {
        const website = "youtube"
        console.log(username)       // will be printed
    }
    // console.log(website)        // will not be printed 
    
    two()
}

one()

// ***************** interesting *********************

console.log(addone(5))      // this line can access addone function 

function addone(num) {
    return num + 1
}


// console.log(addTwo(5))      // this line can not access addTwo function

const addTwo = function (num) {
    return num + 2
}


console.log(addTwo(5))      // this line can access addTwo function

