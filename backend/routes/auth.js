const express = require("express");
const router = express.Router();

router.post("/login",(req,res)=>{


    const {username,password}=req.body;


    if(
        username==="admin" &&
        password==="12345"
    ){

        return res.json({

            success:true,

            token:"mock-jwt-token-123"

        });

    }

    res.status(401).json({
        success:false,
        message:"Invalid credentials"
    });
});

module.exports=router;