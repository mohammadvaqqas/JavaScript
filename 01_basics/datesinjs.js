// Dates 

let myDate = new Date()
console.log(myDate.toString())
console.log(myDate.toDateString())
console.log(myDate.toLocaleDateString())
console.log(myDate.toLocaleTimeString())
console.log(myDate.toLocaleString())

console.log(typeof myDate)

let myCreatedDate = new Date(2026, 0, 23, 5, 3)
//                      Date(year, month, date, hour, minute)
// another syntax
// let myCreatedDate = new Date("2023-01-14")


console.log(myCreatedDate.toLocaleString());

let myTimeStamp = Date.now()    // gives value in ms
// console.log(myTimeStamp)
// console.log(myCreatedDate.getTime())       // to convert in ms
console.log(Math.floor(Date.now()/1000))       // to convert in ms

let newDate = new Date()
console.log(newDate.getMonth() + 1)     // gives month 


const newDate1 = newDate.toLocaleString('default', {
    weekday: "long"
})

console.log(newDate1)