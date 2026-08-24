const val = require("https");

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

        for (let i = 0; i < array.length; i++) {

            try {
                let url = array[i];

                if(!url.startsWith("http://") && !url.startsWith("https://")){
                     url = "https://" + url;
                }
                new URL(url);

                const request = val.request(url, function (response) {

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

                request.on("error", function (error) {
                    array[i] = error;
                    completed++;
                    console.log("Error for", i);
                    if(completed === array.length){
                        resolve(array);
                    }
                    //reject(error);
                });

                request.end();

            } catch (error) {
                //reject(error);
                array[i] = error 
                completed++;
                if(completed===array.length){ 
                    resolve(array);

                }
            }
        }
    });
};


const array = [
    "google.com",
    "https://facebook.com"
];


array.populate()
    .then(function (result) {
        console.log("Final Array:", result);
    })
    .catch(function (error) {
        console.log("Error:", error);
    });