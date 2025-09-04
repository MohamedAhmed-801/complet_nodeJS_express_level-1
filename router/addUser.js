const express = require('express')
const router = express.Router()
const User = require("../models/customerSchema");
var moment = require('moment');
const userControllers =require ("../controllers/userControllers")



router.get('', userControllers.user_add_get);

router.post('', userControllers.user_add_post);

module.exports = router