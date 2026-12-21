const coding = ['js', 'ruby', 'java', 'python', 'cpp']

coding.forEach( function (item) {
    // console.log(item)
})         // callback function ka naam nahi hota hai
// we can use arroww function also 

coding.forEach( (item) => {
    // console.log(item)
})

// another way of writing 

function printme(item) {
    // console.log(item)
}

coding.forEach(printme)



coding.forEach( (item, index, arr) => {
    // console.log(item, index, arr)
})


const mycoding = [
    {
        laguagename: "javascript",
        languagefilename: "js"
    },
    {
        laguagename: "java",
        languagefilename: "java"
    },
    {
        laguagename: "python",
        languagefilename: "py"
    }
]


mycoding.forEach( (item) => {
    console.log(item.laguagename)
})