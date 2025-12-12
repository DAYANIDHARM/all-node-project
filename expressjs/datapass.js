const express = require('express')                          
const app = express()

app.set('view engine' , 'ejs')

app.get('/' , (req , res) => {

    const title = "Student Marksheet"

    const recordOfStudent = [{ name: "Dharm", s1: 98 , s2: 95 , s3: 99 }, { name: "Pritesh", s1: 0 , s2: 10 , s3: 5 }, { name: "Happy", s1: 92 , s2: 90 , s3: 85 } , { name: "Hiten", s1: 85 , s2: 82 , s3: 95 } , { name: "Darshan", s1: 80 , s2: 82 , s3: 75 }]

    res.render('home',{title , recordOfStudent})
})
app.listen(3000)