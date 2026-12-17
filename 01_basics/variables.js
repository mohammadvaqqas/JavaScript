const user_id = 123
let user_name = "Mohammad Vaqqas"
var user_city = "Mau"
user_country = "India"                  // can declare variable like this but not recommended
let user_home               // undefined variable

// user_id = 3221  // can not change const

user_name = "Ali Vaqqas"
user_city = "Lko"
user_country = "America"

/* 
prefer not to use "var" 
because of issue in block scope and functional scope
*/

console.table([user_id, user_name, user_city, user_country])