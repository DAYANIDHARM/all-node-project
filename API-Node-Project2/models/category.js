const mongoose = require('mongoose')

const CategorySchema = mongoose.Schema({
    Category_Name : String
})

module.exports = mongoose.model('category', CategorySchema)