var express = require('express');
var router = express.Router();
var controller = require("../controllers/product");

router.get('/', controller.pageview);

router.post('/createData',controller.createData);

module.exports = router;