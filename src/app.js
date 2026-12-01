require("dotenv").config();
const express = require("express")
const app = express()

const port = process.env.port || 3000;

const path = require("path")
const x = path.join(__dirname , "../public")
app.use(express.static(x))

app.set('view engine' , 'hbs');
const viewDirectory = path.join(__dirname , "../templet1/views")
app.set('views' , viewDirectory)
var hbs = require('hbs')
const partialsPath = path.join(__dirname , '../templet1/partials')
hbs.registerPartials(partialsPath)
app.get("/" , (req,res)=> {
    res.render('index' , {
        title: "HOME",
        head: "Welcome to my website",
        desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
    })
})
app.get("/service" , (req,res)=> {
    res.render('service' , {
        title: "SERVICE",
        fname: "Ali",
        lname: "Sayed",
        age: 33,
    })
})
app.get("/about" , (req,res)=> {
    res.render('about' , {
        title: "ABOUT",
        fname: "Mohamed",
        lname: "Samir",
        age: 35,
    })
})

const forecast = require('./tools/forecast')
const gecode = require('./tools/gecode')

app.get("/weather" , (req,res)=> {
    if(!req.query.address) {
        return res.send({
            error: "you must enter an address"
        })
    }
    gecode(req.query.address , (error,data)=> {
        if(error) {
            return res.send({error})
        }
        console.log(data)
        forecast(data.latitude , data.longitude , (error , forecastData)=> {
            if(error) {
                return res.send({error})
            }
            res.send({
                forecast: forecastData,
                location: req.query.address,
                longitude: data.longitude,
                latitude: data.latitude
            })
        })
    })
})

app.get('/{*splat}' , (req,res)=> {
    res.send("404 page not found")
})

app.listen(port , ()=> {
    console.log("Done")
})