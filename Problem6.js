const EventEmitter = require("events");

const temperature = new EventEmitter();
const pressure = new EventEmitter();
const humidity = new EventEmitter();

// Combine sensor data and send dashboard updates
function observable(temperature, pressure, humidity, callback) {

    let latestTemperature;
    let latestPressure;
    let latestHumidity;

    let hasTemperature = false;
    let hasPressure = false;
    let hasHumidity = false;

    let lastEmitTime = 0;
    let temperatureTimer;
    let pressureTimer;
    let humidityTimer;

    function emitData() {

        const now = Date.now();

        if (now - lastEmitTime < 100) {
            return;
        }
        if (!hasTemperature || !hasPressure || !hasHumidity) {
            return;
        }
        const display = {
            temperature: latestTemperature,
            pressure: latestPressure,
            humidity: latestHumidity
        };
        lastEmitTime = now;

        callback(display);
    }
    temperature.on("data", function(data) {

        latestTemperature = data;
        hasTemperature = true;

        clearTimeout(temperatureTimer);

        temperatureTimer = setTimeout(function() {
            latestTemperature = "N/A";
            emitData();
        }, 1000);

        emitData();
    });

    pressure.on("data", function(data) {

        latestPressure = data;
        hasPressure = true;

        clearTimeout(pressureTimer);

        pressureTimer = setTimeout(function() {
            latestPressure = "N/A";
            emitData();
        }, 1000);

        emitData();
    });

    humidity.on("data", function(data) {

        latestHumidity = data;
        hasHumidity = true;

        clearTimeout(humidityTimer);

        humidityTimer = setTimeout(function() {
            latestHumidity = "N/A";
            emitData();
        }, 1000);

        emitData();
    });
}
observable(
    temperature,
    pressure,
    humidity,
    function(display) {

        console.log("Dashboard:", display);

    }
);

setInterval(function() {
    temperature.emit("data", (20 + Math.random() * 10).toFixed(1));
}, Math.random() * 1900 + 100);
setTimeout(function() {
    process.exit();
}, 10000);


setInterval(function() {
    pressure.emit("data", (1000 + Math.random() * 20).toFixed(1));
}, Math.random() * 1900 + 100);
setTimeout(function() {
    process.exit();
}, 10000);


setInterval(function() {
    humidity.emit("data", (40 + Math.random() * 30).toFixed(1));
}, Math.random() * 1900 + 100);
setTimeout(function() {
    process.exit();
}, 10000);