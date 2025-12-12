var express = require('express');
var router = express.Router();
var controller = require("../controller/controller");

router.get('/', controller.pageview);

router.post('/createData' , controller.createData)

module.exports = router;