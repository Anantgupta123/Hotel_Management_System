const express = require("express");
const {createStaff , staffLogin, staffLogout, getAllStaff} = require("../controllers/staff.controller.js")
const middleware = require("../middleware/staff.middleware.js")

const router = express.Router();

//All post methods
router.post("/register",middleware.staffVerification,middleware.adminAccess,createStaff)
router.post("/login",staffLogin)
router.post("/logout",staffLogout)

//All get methods
router.get("/",middleware.staffVerification,getAllStaff)


module.exports =  router