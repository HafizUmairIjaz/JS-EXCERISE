

const val = require("https"); 
const cache = new Map(); 
// Fetch data and store it in cache
function memoizedFetch(URL) {  
    return new Promise(function(resolve, reject) { 
 // Return cached data if available
        if (cache.has(URL)) { 
            resolve(cache.get(URL));  
            return; 
        } 
        console.log("API REQUEST");

        const req = val.request(URL, function(response) {  

            let result = ""; 

            response.on("data", function(chunks) { 
                result += chunks; 
            }); 

            // Save response in cache
            response.on("end", function() { 
                cache.set(URL, result); 
                resolve(result); 
            }); 
        }); 

        req.on("error", function(error) { 
            reject(error); 
            
        }); 
        req.end(); 
    }); 
}
memoizedFetch("https://jsonplaceholder.typicode.com/posts/1")
    .then(function(result) {
        console.log("First Call:", result);

        return memoizedFetch("https://jsonplaceholder.typicode.com/posts/1");
    })
    .then(function(result) {
        console.log("Second Call:", result);
    })
    .catch(function(error) {
        console.log("Error:", error);
    });