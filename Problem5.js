const https = require("https");

const urls = [
    "https://jsonplaceholder.typicode.com/posts/1",
    "https://jsonplaceholder.typicode.com/posts/2",
    "https://jsonplaceholder.typicode.com/posts/3"
];

// PROBLEM 5A Callback (SERIAl)
// Process one URL at a time
function processUrlCallback(urls, result, i, callback) {

    const request = https.request(
        urls[i],
        function(response) {

            let store = "";

            response.on("data", function(chunks) {
                store += chunks;
            });

            response.on("end", function() {
                result[i] = store;
                callback();
            });
        }
    );

    request.on("error", function(error) {
        console.log("Callback error:", error.message);

        result[i] = "request failed";

        callback();
    });

    request.end();
}


function fetchUrlsCallback(urls, finalCallback) {

    const result = [];

    function next(i) {

        if (i >= urls.length) {
            finalCallback(result);
            return;
        }

        processUrlCallback(urls, result, i, function() {
            next(i + 1);
        });
    }

    next(0);
}

// PROBLEM 5B - promise (Serial)
function processUrlPromise(urls, result, i) {

    return new Promise(function(resolve, reject) {

        const request = https.request(
            urls[i],
            function(response) {

                let store = "";

                response.on("data", function(chunks) {
                    store += chunks;
                });

                response.on("end", function() {
                    result[i] = store;
                    resolve();
                });
            }
        );

        request.on("error", function(error) {
            reject(error);
        });

        request.end();
    });
}


function fetchUrlsPromiseSerial(urls, finalCallback) {

    const result = [];

    function next(i) {

        if (i >= urls.length) {
            finalCallback(result);
            return;
        }

        processUrlPromise(urls, result, i)
            .then(function() {
                next(i + 1);
            })
            .catch(function(error) {

                console.log("Promise Serial error:", error.message);

                result[i] = "request failed";

                next(i + 1);
            });
    }

    next(0);
}

// PROBLEM 5C - promise (parallel)

function processUrlParallel(urls, result, i) {

    return new Promise(function(resolve, reject) {

        const request = https.request(
            urls[i],
            function(response) {

                let store = "";

                response.on("data", function(chunks) {
                    store += chunks;
                });

                response.on("end", function() {
                    result[i] = store;
                    resolve();
                });
            }
        );

        request.on("error", function(error) {
            reject(error);
        });

        request.end();
    });
}

function fetchUrlsParallel(urls, finalCallback) {

    const result = [];
    const promises = [];

    for (let i = 0; i < urls.length; i++) {

        promises.push(
            processUrlParallel(urls, result, i)
                .catch(function(error) {

                    console.log("Parallel error:", error.message);

                    result[i] = "request failed";
                })
        );
    }

    Promise.all(promises)
        .then(function() {
            finalCallback(result);
        });
}

// PROBLEM 5D - ASYNC, Await

function processUrlAsync(urls, result, i) {

    return new Promise(function(resolve, reject) {

        const request = https.request(
            urls[i],
            function(response) {

                let store = "";

                response.on("data", function(chunks) {
                    store += chunks;
                });

                response.on("end", function() {
                    result[i] = store;
                    resolve();
                });
            }
        );

        request.on("error", function(error) {
            reject(error);
        });

        request.end();
    });
}


async function fetchUrlsAsync(urls) {

    const result = [];
    const promises = [];

    for (let i = 0; i < urls.length; i++) {

        promises.push(
            processUrlAsync(urls, result, i)
                .catch(function(error) {

                    console.log("Async/Await error:", error.message);

                    result[i] = "request failed";
                })
        );
    }

    await Promise.all(promises);

    return result;
}

// Test
// 5A - Callback Serial

console.log("\n 5A CALLBACK serial ");

console.time("Callback Serial");

fetchUrlsCallback(urls, function(result) {

    console.log("Final Result:", result);

    console.timeEnd("Callback Serial");


    // 5B - Promise Serial
    console.log("\n 5B - Promise serial");

    console.time("Promise Serial");

    fetchUrlsPromiseSerial(urls, function(result) {

        console.log("Final Result:", result);

        console.timeEnd("Promise Serial");


        // 5C - Promise Parallel
        console.log("\n5C - Promise parallel ");

        console.time("Promise Parallel");

        fetchUrlsParallel(urls, function(result) {

            console.log("Final Result:", result);

            console.timeEnd("Promise Parallel");


            // 5D - Async/Await
            console.log("\n 5D - Async,Await ");

            console.time("Async/Await");

            fetchUrlsAsync(urls)
                .then(function(result) {

                    console.log("Final Result:", result);

                    console.timeEnd("Async/Await");
                })
                .catch(function(error) {

                    console.log("Async/Await error:", error.message);
                });

        });

    });

});