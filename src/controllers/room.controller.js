const { json } = require("express");
const roomModel = require("../models/room.model.js");


async function createRoom(req,res){

    const {roomNo , cleanStatus , availability , price , roomType} = req.body;

    const room = await roomModel.findOne({roomNo});

    if(room){
        return res.status(400).json({
            message:"This room is listed"
        })
    }

    const newRoom = await roomModel.create({
        roomNo,
        cleanStatus,
        availability,
        price,
        roomType
    })

    res.status(201).json({
        message:"Room is created successfully",
        rooom:newRoom
    })

}

async function getRoom(req,res){

    const rooms = await roomModel.find();

    res.status(200).json({
        message:"All rooms data",
        numbers:rooms.length,
        rooms

    })
}

module.exports = {
    createRoom,
    getRoom
}