const express = require('express')
const app = express()

const fs = require('fs')

app.get('/' , (req , res) => {
    res.render('test1.ejs')
})

app.listen(3000)