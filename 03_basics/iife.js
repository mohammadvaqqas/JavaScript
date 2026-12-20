// Immediately invoked function expressions (IIFE)

// named IIFE
(function func() {
    console.log(`DB connected one`)   
})();           // we should add semicolon after IIFE if we proceed without semi colon next fuction will give error


// unknown IIFE
((name) => {
    console.log(`DB connected two ${name}`)
})("Vaqqas");


// (                   )(                  )
// (function definition)(function execution)