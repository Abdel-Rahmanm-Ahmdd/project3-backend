let form = document.getElementById("form1")

form.addEventListener('submit' , (e)=> {
    e.preventDefault()
    weatherFunction()
    form.reset()
})

const locationWth = document.getElementById("location")
const forecastWth = document.getElementById("forecast")
const error = document.getElementById("error")
const longitude = document.getElementById("long")
const latitude = document.getElementById("lat")
const weatherInfo = document.querySelector(".weather-info")
const submitBtn = document.getElementById("submit")

const weatherFunction = async ()=> {
    try {
        const address = document.getElementById("address").value;
        const res = await fetch("http://localhost:3000/weather?address=" + address);
        const data = await res.json()
        console.log(data)
            if(data.error) {
            error.innerHTML = data.error
            locationWth.innerHTML = ""
            forecastWth.innerHTML = ""
            longitude.innerHTML = ""
            latitude.innerHTML = ""
            weatherInfo.style.display= "none"
        }else {
            locationWth.innerHTML = data.location
            forecastWth.innerHTML = data.forecast
            longitude.innerHTML = data.longitude
            latitude.innerHTML = data.latitude
            error.innerHTML = ""
            weatherInfo.style.display= "block"
        }
    }
    catch (error) {
        console.log(error)
    }
}

const getLogAndLit = async ()=> {
    const res = await fetch("http://localhost:3000/weather?longitude=" + longitude + "&latitude=" + latitude)
}