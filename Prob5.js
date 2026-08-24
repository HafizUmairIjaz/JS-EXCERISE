
// 5A - Callback Serial


{
    const val = require("https");

    function processUrl(urls, result, i, callback) {
        const request = val.request(urls[i], function (response) {

            let store = "";

            response.on("data", function (chunks) {
                store += chunks;
            });

            response.on("end", function () {
                result[i] = store;
                callback();
            });
        });

        request.on("error", function (error) {
            console.log("error", error.message);
            result[i] = "request failed";
            callback();
        });

        request.end();
    }

    function fetchUrls(urls, finalcallback) {

        const result = [];

        function next(i) {

            if (i >= urls.length) {
                finalcallback(result);
                return;
            }

            processUrl(urls, result, i, function () {
                next(i + 1);
            });
        }

        next(0);
    }

    const urls = [
        "https://jsonplaceholder.typicode.com/posts/1",
        "https://jsonplaceholder.typicode.com/posts/2",
        "https://jsonplaceholder.typicode.com/posts/3"
    ];

    fetchUrls(urls, function (result) {
        console.log("5A Final Result:", result);
    });
}



// 5B - Promise Serial


{
    const val = require("https");

    function processUrl(urls, result, i) {

        return new Promise(function (resolve, reject) {

            const request = val.request(urls[i], function (response) {

                let store = "";

                response.on("data", function (chunks) {
                    store += chunks;
                });

                response.on("end", function () {
                    result[i] = store;
                    resolve();
                });
            });

            request.on("error", function (error) {
                reject(error);
            });

            request.end();
        });
    }

    function fetchUrls(urls, finalcallback) {

        const result = [];

        function next(i) {

            if (i >= urls.length) {
                finalcallback(result);
                return;
            }

            processUrl(urls, result, i)
                .then(function () {
                    next(i + 1);
                })
                .catch(function (error) {
                    console.log("error", error.message);
                    result[i] = "request error";
                    next(i + 1);
                });
        }

        next(0);
    }

    const urls = [
        "https://jsonplaceholder.typicode.com/posts/1",
        "https://jsonplaceholder.typicode.com/posts/2",
        "https://jsonplaceholder.typicode.com/posts/3"
    ];

    fetchUrls(urls, function (result) {
        console.log("5B Final Result:", result);
    });
}



// 5C - Promise Parallel


{
    const val = require("https");

    function processUrl(urls, result, i) {

        return new Promise(function (resolve, reject) {

            const request = val.request(urls[i], function (response) {

                let store = "";

                response.on("data", function (chunks) {
                    store += chunks;
                });

                response.on("end", function () {
                    result[i] = store;
                    resolve();
                });
            });

            request.on("error", function (error) {
                reject(error);
            });

            request.end();
        });
    }

    function fetchUrls(urls, finalcallback) {

        const result = [];
        const promis = [];

        for (let i = 0; i < urls.length; i++) {
            promis.push(processUrl(urls, result, i));
        }

        Promise.all(promis)
            .then(function () {
                finalcallback(result);
            })
            .catch(function (error) {
                console.log("error", error.message);
            });
    }

    const urls = [
        "https://jsonplaceholder.typicode.com/posts/1",
        "https://jsonplaceholder.typicode.com/posts/2",
        "https://jsonplaceholder.typicode.com/posts/3"
    ];

    console.time("Parallel");

    fetchUrls(urls, function (result) {

        console.log("5C Final Result:", result);

        console.timeEnd("Parallel");
    });
}



// 5D - Async Await


{
    const val = require("https");

    function processUrl(urls, result, i) {

        return new Promise(function (resolve, reject) {

            const request = val.request(urls[i], function (response) {

                let store = "";

                response.on("data", function (chunks) {
                    store += chunks;
                });

                response.on("end", function () {
                    result[i] = store;
                    resolve();
                });
            });

            request.on("error", function (error) {
                reject(error);
            });

            request.end();
        });
    }

    async function fetchUrls(urls) {

        const result = [];
        const promis = [];

        for (let i = 0; i < urls.length; i++) {
            promis.push(processUrl(urls, result, i));
        }

        await Promise.all(promis);

        return result;
    }

    const urls = [
        "https://jsonplaceholder.typicode.com/posts/1",
        "https://jsonplaceholder.typicode.com/posts/2",
        "https://jsonplaceholder.typicode.com/posts/3"
    ];

    async function main() {

        try {

            const result = await fetchUrls(urls);

            console.log("5D Final Result:", result);

        } catch (error) {

            console.log("error", error.message);
        }
    }

    main();
}