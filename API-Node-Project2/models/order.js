const mongoose = require('mongoose')

const orderSchema = mongoose.Schema({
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
    Order_Qty : Number
})

module.exports = mongoose.model('order', orderSchema)