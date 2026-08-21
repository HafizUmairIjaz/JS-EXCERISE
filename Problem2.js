


const val = require("https");
// Populate array with API responses
Array.prototype.populate = function () {

    const array = this;

    return new Promise(function (resolve, reject) {

        if (!Array.isArray(array)) {
            reject(new Error("This is not an array"));
            return;
        }

        let completed = 0;

        // Empty array case
        if (array.length === 0) {
            resolve(array);
            return;
        }
        // Process all URLs    
        for (let i = 0; i < array.length; i++) {

            try {
                new URL(array[i]);

                const request = val.request(array[i], function (response) {

                    let result = "";

                    response.on("data", function (chunks) {
                        result += chunks;
                    });

                    response.on("end", function () {

                        array[i] = result;
                        completed++;

                        console.log("Response received for:", i);

                        if (completed === array.length) {
                            resolve(array);
                        }
                    });
                });
                 // Store response in array
                request.on("error", function (error) {
                    reject(error);
                });

                request.end();

            } catch (error) {
                reject(error);
            }
        }
    });
};


const array = [
    "https://google.com",
    "https://facebook.com"
];


array.populate()
    .then(function (result) {
        console.log("Final Array:", result);
    })
    .catch(function (error) {
        console.log("Error:", error);
    });

    




