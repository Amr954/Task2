const request = require("request")

const maptiler = (address, callback) => {
    const url = "https://api.maptiler.com/geocoding/" + address + ".json?key=IqMA2AzkUXcxjjQpg3PE"

    request({ url, json: true }, (error, response) => {
        if (error) {
            callback("unable to connect maptiler service", undefined);
        } else if (typeof response.body === "string") {
            console.log(response.body, undefined);
        } else if (response.body.features.length == 0) {
            callback("No matching location found please enter a valid location", undefined)
        } else {
            callback(undefined, {
                longtitude: response.body.features[0].center[0],
                latitude: response.body.features[0].center[1]
            })
        }
    })
}

module.exports = maptiler


