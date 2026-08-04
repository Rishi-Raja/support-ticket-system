const authMiddleware=(req,res,next)=>{
    const header=req.headers.authorization;
    if(!header){
        return res.status(401).json({
            message:"Token missing"

        });

    }

    const token=header.split(" ")[1];

    if(token !== "mock-jwt-token-123"){
        return res.status(401).json({
            message:"Invalid token"
        });
    }
    next();
};

module.exports=authMiddleware;