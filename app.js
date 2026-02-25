// Task 2

/*
 * Prompt the user to enter the name of a country via the terminal.
* Use a suitable API (weather API, Geocoding API) to fetch the required data (temperature, longitude, latitude) based on the provided country name.
* Implement error handling for cases where the API is unavailable (incorrect token), the country name is not found or Network errors.
* Display the fetched data (temperature, longitude, latitude) in a clear and readable format to the user.
 */

const forecast = require("./data1/forecast")
const maptiler = require("./data1/maptiler")

const country = process.argv[2]

maptiler(country, (error, data) => {
    console.log("ERROR :", error);
    console.log("DATA :", data);

    forecast(data.latitude, data.longtitude, (error, data) => {
        console.log("ERROR :", error);
        console.log("DATA :", data);
    })
})

process.argv