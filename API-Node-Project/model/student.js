const mongoose = require('mongoose')

const studentSchema = mongoose.Schema({
    name : String,
})

module.exports = mongoose.model('api2', studentSchema)