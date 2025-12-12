const mongoose = require('mongoose')

const userrrrSchema = mongoose.Schema({
    username : String,
    email :  String,
    password : String,
    profile : String
})

module.exports = mongoose.model('api3', userrrrSchema)