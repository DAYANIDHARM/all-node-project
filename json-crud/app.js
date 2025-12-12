const express = require('express')
const app = express()
const fs = require('fs')

app.set('view engine', 'ejs')

let setData = []
let updateid = null

const readData = fs.readFileSync('data.json', 'utf-8')

if (readData != '') {
    setData = JSON.parse(readData)
}

app.get('/', (req, res) => {
    res.render('home1' , {setData , updatedata : null})
})

app.get('/inputdata' , (req , res) => {
    const data = req.query

    if(updateid != null){
        setData[updateid] = data
    }
    else{
        setData.push(data)
    }
    fs.writeFileSync('data.json', JSON.stringify(setData))
    res.redirect('/')
})

app.get('/deletedata/:id' , (req,res) => {
    const deleteid = req.params.id

    setData.splice(deleteid , 1)
    fs.writeFileSync('data.json', JSON.stringify(setData))
    res.redirect('/')
})

app.get('/updatedata/:id' , (req,res) => {
    updateid = req.params.id
    // console.log(updateid)

    const updatedata = setData[updateid]
    res.render('home1',{updatedata , setData})
})

app.listen(3000)