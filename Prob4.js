const val = require("https");

function createMemoizedFetch() {
    const cache = new Map();

    return function memoizedFetch(URL) {
        return new Promise(function(resolve, reject) {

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
    };
}

const memoizedFetch = createMemoizedFetch();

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
    