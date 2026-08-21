function sum(num) { 
    let total = num 
     function next( nextnum ){ 
        if(nextnum=== undefined){ 
            return total;
        }
        total += nextnum 
        return next

    }
    return next
}
// Test the function
console.log(sum(1)(2)(3)());
console.log(sum(1)(2)(3)(4)(5)());