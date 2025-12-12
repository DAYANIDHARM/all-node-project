const mongoose = require('mongoose')
const userSchema = mongoose.Schema({
    name : String,
    surname : String,
    age : Number,
    hobby : String
})

module.exports = mongoose.model('app',userSchema)