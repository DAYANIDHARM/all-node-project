let USER = require('../model/app')

exports.pageView = async (req, res) => {

    const data = await USER.find()

    res.render('app.ejs',{data , editrecord : null})
}

exports.createData = async (req, res) => {
    const data = req.query

    if(data.id != '')
    {
        await USER.findByIdAndUpdate(data.id , data)
    }
    else
    {
        await USER.create(data)
    }
    
    res.redirect('/')
}

exports.deleteData = async(req , res) => {
    const deleteid = req.params.id

    await USER.findByIdAndDelete(deleteid)

    res.redirect('/')
}

exports.editData = async(req,res) => {
    const editId = req.params.id
    const editrecord = await USER.findById(editId)
    const data = await USER.find()

    res.render('app.ejs' , {editrecord , data})
}