const mongoose = require('mongoose')

const ProductSchema = mongoose.Schema({
    Category_Name : String,
    Product_SKU_Id : String,
    Product_Name : String,
    Product_Description : String,
    Product_Brand : String,
    Product_Price : Number,
    Product_Color : String,
    Product_Size : String,
    Product_Stock : Number,
    Product_Qty : Number,

    Product_Dimensions: {
        Length: Number,
        Width: Number,
        Height: Number
    },

    Product_Weight : Number,
    Product_Review : String,

    Product_Warranty : {
        Warranty_Summary : String,
        Covered_In_Warranty : String,
        Not_Covered_In_Warranty : String
    },
    
    Product_Manufacturer : String,
    Product_Packer : String,
    Product_Importer : String,
    Product_CountryOfOrigin : String
})

module.exports = mongoose.model('product', ProductSchema)
