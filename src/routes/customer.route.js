const express = require("express");
const middleware = require("../middleware/staff.middleware.js")
const {addCustomer, checkOut, updateUserDetail, getAllCustomer, deleteCustomer} = require("../controllers/customer.controller.js")


const router = express.Router();


//All post methods 
router.post("/checkin",middleware.staffVerification,addCustomer)
router.post("/checkout",middleware.staffVerification,checkOut)


// All patch mrthods
router.patch("/:id",middleware.staffVerification,updateUserDetail)


//All get methods
router.get("/get",middleware.staffVerification,getAllCustomer)


//All delete methods
router.delete("/:id",middleware.staffVerification,deleteCustomer)


module.exports = router;