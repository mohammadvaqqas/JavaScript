// const tinderUser = new Object()     //declaration of object (singleton) 
const tinderUser = {}       // declaration of object (non singleton)
tinderUser.id = "123abc"
tinderUser.name = "Vaqqas"
tinderUser.isLoggedIn = false

// console.log(tinderUser);

const regularUser = {
    email : "xyz@gmail.com",
    fullname : {
        userFullName : {
            firstName : "mohammad",
            lastName : "vaqqas"
        }
    }
}

// console.log(regularUser.fullname.userFullName.lastName)     // accessing nested objects 

// ********** adding two objects **********

const obj1 = {
    1 : "a",
    2 : "b"
}
const obj2 = {
    3 : "c",
    4 : "d"
}

const obj3 = {obj1, obj2}       // object inside object
// console.log(obj3);
// const obj4 = Object.assign({}, obj1, obj2)      // single object assign returns new obj 
// good practice to give paranthsis
// console.log(obj4);
// another way 
const obj5 = {...obj1, ...obj2}     //same as assgin (mostly used)
// console.log(obj5);


const user = [
    {
        id : 1,
        email : "abc@gmail.com"
    },
    {
        id : 2,
        email : "abc2@gmail.comm"
    }
]


// console.log(user[1].email)


// console.log(tinderUser);
// console.log(Object.keys(tinderUser))        // returns array


// console.log(tinderUser.hasOwnProperty('isLoggedIn'))        // checks if object has property named isLoggedIn

//***************** object destructure ************/

const course = {
    coursename : "js in hindi",
    price : "999",
    courseInstructor : "Ali"
}

// course.courseInstructor
const {courseInstructor : instructor} = course
console.log(instructor);


// API received in JSON file 

// {
//     "name" : "Vaqqas",
//     "courseName" : "js in hindi",
//     "price" : "free"
// }

// sometimes received in array form
[
    {},
    {},
    {}
]