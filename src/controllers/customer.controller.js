const customerModel = require("../models/customer.model")
const roomModel = require("../models/room.model.js")
const {sendEmailToCustomer} = require("../servive/email.service.js")


async function addCustomer(req,res){


    try {
        let {name , age , gender , phone , deposite , days , roomType,check,email} = req.body;

        if(check === "CheckOut"){
            return res.status(400).json({
                message:"This user is not check how you can check out "
            })
        }
    
        if(age <18 ){
            return res.status(400).json({
                message:"Age must be grater than 18"
            })
        }
    
        if(!/^[0-9]{10}$/.test(phone)){
            return res.status(400).json({
              message:"Phone number must be exactly 10 digits"
            })
    
        }
    
        const findRoom = await roomModel.findOne({
            roomType: roomType,
            availability: "Available",
            cleanStatus: "Clean"
        })
    
        if(!findRoom){
            return res.status(400).json({
                message:"Brother room in not Available"
            })
        }

    
    
        const newCustomer = await customerModel.create({
            name,
            age,
            gender,
            phone,
            deposite,
            days,
            roomType,
            room:findRoom._id,
            check,
            email
            
        })

        findRoom.availability = "Occupied"
        await findRoom.save()
    
        const roomNo = findRoom.roomNo
    
        res.status(201).json({
            message:"Customer created successfully !!!!",
            roomno:roomNo,
            newCustomer
    
        })

        await sendEmailToCustomer(newCustomer.email,newCustomer.name)
    } catch (error) {

        console.log("Error in customer controller",error)
        
    }

}

async function checkOut(req,res){

    const {phone} = req.body;

    const customer = await customerModel.findOne({phone}).populate("room");

    if(!customer){

        return res.status(400).json({
            messafe:"This customer is not there"
        })
    }

    if(customer.check ==="CheckOut"){
        
        return res.status(400).json({
            message:"This customer is alredy checK out"
        })
    }

    const room = await roomModel.findById(customer.room);

    const checkInDate = new Date(customer.days);
    const checkOutDate = new Date() ;

    const totalTime = checkOutDate - checkInDate;

    const days = Math.ceil(totalTime / (60*60*1000*24))


    const totalAmount = room.price *Number(days)

    const pendingAmount = totalAmount - customer.deposite

    customer.check = "CheckOut";
    await customer.save()

    room.availability = "Available"
    room.cleanStatus = "Dust"
    await room.save();

    res.status(201).json({
        message:"Customer checkOut successfully",
        pending:pendingAmount,
        customer:customer,

    })


}


async function updateUserDetail(req,res){

    try {
        const {id} = req.params
    
        const {name , age , gender  , roomType , deposite , phone} = req.body ;
    
        const customer = await customerModel.findById(id);
    
        if(!customer){
            return res.status(400).json({
                message:"This customer is not Available"
            })
        }
    
        if(customer.check === "CheckOut"){
            return res.status(400).json({
                message:"This customer is Checkouted"
            })
        }
    
        if(roomType && roomType !== customer.roomType){
    
            const oldRoom = await roomModel.findById(customer.room);
    
            const newRoom = await roomModel.findOne({
                roomType:roomType,
                availability:"Available",
                cleanStatus:"Clean"
            })
    
            if(!newRoom){
    
             return res.status(400).json({
                message:"Room is not Available"
              })
            }

            customer.room = newRoom._id;
            customer.roomType = roomType;
            oldRoom.availability = "Available"
            await oldRoom.save()
    
            newRoom.availability = "Occupied"
            await newRoom.save()
    
            
        }


        if(name) customer.name = name;
        if(age)  customer.age = age ;
        if(gender) customer.gender = gender ;
        if(phone) customer.phone = phone;
        if(deposite) customer.deposite = deposite;
    
        await customer.save()
    
    
        res.status(200).json({
            message:"Detail updated successfully",
            customer
        })

    } catch (error) {

        console.log("Error in panel",error)
        
    }

}

async function getAllCustomer(req,res){

    const customer = await customerModel
    .find({check:"CheckIn"})
    .populate("room", "roomNo");  // sirf roomNo le rahe

        const data = customer.map(c => ({
            name: c.name,
            roomNo: c.room?.roomNo   // optional chaining (safe)
        }));


    res.status(201).json({
        message:"All custome data",
        data
    })
}


async function deleteCustomer(req,res){

    try {
        const {id} = req.params ;

        const customer = await customerModel.findById(id)

        if (!customer) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        const room = await roomModel.findById(customer.room)

        room.availability = "Available";
        room.cleanStatus = "Dust";
        await room.save()

        await customerModel.findByIdAndDelete(id)

        res.status(200).json({
            message:"Delete the customer",
            customer
        })
    
    } catch (error) {

        console.log("Error in some delete customer",error)
        
    }


}





module.exports = {
    addCustomer,
    checkOut,
    updateUserDetail,
    getAllCustomer,
    deleteCustomer
}