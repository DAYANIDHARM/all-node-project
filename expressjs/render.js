const express = require('express')                          
const app = express()

app.set('view engine' , 'ejs')

app.get('/' , (req , res) => {
    res.render('home')
})

app.get('/About' , (req , res) => {
    res.render('about')
})

app.get('/Home' , (req , res) => {
    res.redirect('/')
})

app.listen(3000)