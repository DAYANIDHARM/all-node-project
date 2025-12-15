const USER = require('../models/category');


exports.pageview = async (req, res) => {
    //   res.send("HElloo")
    try {
        const data = await USER.find()
        res.status(200).json({
            status : 'Success',
            message : 'Data found',
            data : data
        })   
    } catch (error) {
        res.status(404).json({
            status: 'Fail',
            message: error.message
        })
    }
      
};

exports.createData = async (req, res) => {
    const data = req.body

    try {
        const user = await USER.create(data)
        // console.log(data);
        res.status(201).json({
            status : 'Success',
            message : 'Data create success',
            data : user
        })
    } catch (error) {
        res.status(404).json({
            status : 'Fail',
            message : error.message
        })
    }
    
};