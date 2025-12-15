const mongoose = require('mongoose')

const OrderSchema = mongoose.Schema({
    Product_Name : String,
    Product_SKU_Id : String,
    Customer_Name : String,
    Customer_Address : {
        House_No : String,
        Residency_Name : String,
        Resedency_Near : String,
        Area_Name : String,
        City_Name : String,
        State_Name : String,
        Pincode_No : Number
    },
    Customer_Mo_Number : Number,
    Order_Qty : Number,
    Payment_Method : String
})

module.exports = mongoose.model('order', OrderSchema)