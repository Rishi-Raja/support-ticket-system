const express = require("express");
const Ticket = require("../models/Ticket");
const authMiddleware = require("../middleware/authMiddleware");
const router=express.Router();

// Protect all ticket routes
router.use(authMiddleware);

// CREATE TICKET
router.post("/",async(req,res)=>{
    try{

        const {
            title,
            description,
            priority,
            assignedTo
        } = req.body;

        if(
            !title ||
            !description ||
            !priority
        ){
            return res.status(400).json({
                message:"Required fields missing"
            });
        }

        const ticket=new Ticket({
            title,
            description,
            priority,
            assignedTo

        });

        await ticket.save();
        res.status(201).json(ticket);
    }
    catch(error){
        res.status(500).json({
            message:error.message
        });
    }
});


// GET ALL TICKETS
router.get("/",async(req,res)=>{
    try{
        const tickets=await Ticket
        .find()
        .sort({
            createdAt:-1
        });
        res.json(tickets);
    }
    catch(error){
        res.status(500).json({
            message:error.message
        });
    }

});

// UPDATE STATUS
router.patch("/:id/status",async(req,res)=>{
    try{
        const {status}=req.body;
        const ticket=await Ticket.findById(
            req.params.id
        );

        if(!ticket){
            return res.status(404).json({
                message:"Ticket not found"
            });
        }
        ticket.status=status;
        await ticket.save();
        res.json(ticket);
    }
    catch(error){
        res.status(500).json({
            message:error.message
        });
    }

});
module.exports=router;