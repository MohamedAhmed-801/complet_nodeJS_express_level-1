const express = require('express')
const router = express.Router()
const User = require("../models/customerSchema");
var moment = require('moment');
const userControllers = require("../controllers/userControllers")
//get request
router.get("/", userControllers.user_index_get);



router.get("/edit/:id", userControllers.user_edit_get);

router.get("/view/:id", userControllers.user_view_get);

//post request
router.post("/search", userControllers.user_search_post);



//Delete request
router.delete("/delete/:id", userControllers.user_delete);

//Update Request
router.put("/edit/:id", userControllers.user_edit_put);


module.exports = router