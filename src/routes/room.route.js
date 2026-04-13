const express = require("express");
const middleware = require("../middleware/staff.middleware.js")
const {createRoom, getRoom} = require("../controllers/room.controller.js")


const router = express.Router();


router.post("/new",middleware.staffVerification,middleware.adminAccess,createRoom)

router.get("/",middleware.staffVerification,getRoom)




module.exports = router