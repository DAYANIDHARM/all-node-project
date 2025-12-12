const mongoose = require('mongoose')

const studentSchema = mongoose.Schema({
    Student_name : String,
    s1 : Number,
    s2 : Number,
    s3 : Number
})

module.exports = mongoose.model('api1', studentSchema)