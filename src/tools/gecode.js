const request = require("request")
const gecode = (address,callback)=> {
    const url = "https://api.mapbox.com/search/geocode/v6/forward?q=" + address + "&proximity=-73.990593%2C40.740121&access_token="+ process.env.MAPBOX_TOKEN;
    request({url: url, json: true}, (error , response)=> {
        if(error) {
            callback("this site is not found" , undefined)
        }else if (response.body.message) {
            callback(response.body.message , undefined)
        }else if(response.body.features.length === 0) {
            callback("unable to find location" , undefined)
        }else {
            callback(undefined , {
                longitude: response.body.features[0].geometry.coordinates[0],
                latitude: response.body.features[0].geometry.coordinates[1]
            })
        }
    })
}

module.exports = gecode;