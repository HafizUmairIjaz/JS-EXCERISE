function sum( ...numberss) {
   let total = 0;
   for (let i = 0; i < numberss.length; i++) {
       total += numberss[i];
   }
   return total;
}
console.log(sum(1, 2, 3, 4, 5));
console.log(sum(10, 20, 30)); 