// function using rest parameters
function sum( ...numbers) {
   let total = 0;
   for (let i = 0; i < numbers.length; i++) {
       total += numbers[i];
   }
   return total;
}

// output 
console.log(sum(1, 2, 3, 4, 5));
console.log(sum(10, 20, 30)); 