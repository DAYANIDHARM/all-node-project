var express = require('express');
var router = express.Router();
var controller = require("../controller/student");
const multer = require('multer')


router.get('/', controller.pageview);

router.post('/createData',controller.createData);

module.exports = router;