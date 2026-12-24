const promiseOne = new Promise(function(resolve, reject) {      // creation of promise
    // Do an async task 
    // DB calls, cryptography, network 
    setTimeout(() => {
        // console.log('Async task is complete');
        resolve()       // it connects .then()
    }, 1000);
})

promiseOne.then(function() {           // it has connction with resolve - ye call back receive karta hai aur function automatically argument leta hai

    // console.log('Promise consumed');
})


// another way of writing promise

new Promise(function(resolve, reject) {
    setTimeout(() => {
        // console.log('Async task completed')
        resolve()
    }, 1000);
}).then(function() {
    // console.log("Async 2 resolved")
})


// Receiving data using promise


const promiseThree = new Promise(function(resolve, reject) {
    setTimeout(() => {
        resolve({username: 'Vaqqas', email: 'vaqqas@gmail.com'})
    }, 1000);
})

promiseThree.then(function (user) {
    // console.log(user);
    
})


// using resolve reject in promise

const promiseFour = new Promise(function (resolve, reject) {
    setTimeout(() => {
        let error = true
        if(!error) {
            resolve({user: 'Vaqqas', pass: '123'})
        } else {
            reject('ERROR: Something went wrong')
        }
    }, 1000);
})


// We can't take values or access object values like this 

// const userName = promiseFour.then((user) => {
//     console.log(user);
//     return user.user                     // this will give error
// })

// console.log(userName)


// correct way to access the data 


promiseFour
.then((user) => {
    // console.log(user);
    return user.user
})
.then((returnedusername) => {
    console.log(returnedusername)
})
.catch((err) => {
    // console.log(err)
}).finally(() => {
    // console.log("Finally executed")
})


// async and await

const promiseFive = new Promise(function (resolve, reject) {
    setTimeout(() => {
        let error = true
        if (!error) {
            resolve({username: 'javaScript', pass: '123'})
        } else {
            reject('ERROR: JS went wrong')
        }
    }, 1000);
})

// async await directly can't handle error 
// unhandledPromiseRejection

async function consumePromiseFive () {
    try {
        const response = await promiseFive
        console.log(response)
    } catch (err) {
        console.log(err)
        console.log("Error while resolving promise")
    }
} 

consumePromiseFive()


// we can either use .then() and .catch() or async/await
// fetch () : starts the process of fetchig a resource from the network, returning a promise which is fullfilled once the responce is available 


async function getAllUser() {
    try {
    const response = await  fetch('https://api.github.com/users/mohammadvaqqas')
    const data = await response.json()                // response bhi time leta hai to isko bhi await karana padega agar nahi karayenge to promise {<pending>} aayega value nahi milegi.
    console.log(data)
    } catch (err) {
        console.log('Error while fetching github data')
    }
}

// getAllUser()



// isi function ko .then() aur .catch me karte hai

fetch('https://api.github.com/users/mohammadvaqqas')
.then((response) => {
    return response.json()
})
.then((data) => {
    console.log(data)
})
.catch((err) => console.log(err))



// Terminal me async await wale function sabse end me ho rhe hai jabki code pahle likha hua hai

// cz fetch ke liye alag se ek queue banti hai jiska name hota hai micro task queue jo ek priority queue hai to baki queue ke element ko rok diya jata hai