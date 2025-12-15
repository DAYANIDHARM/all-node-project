var express = require('express');
var router = express.Router();
var controller = require("../controllers/category");

router.get('/', controller.pageview);

router.post('/createData',controller.createData);

module.exports = router;