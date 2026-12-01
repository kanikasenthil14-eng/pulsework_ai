

const errorHandler = (error,req,res,next)=>{
    console.log(err.massage);
    const statusCode=err.message || 500;
    res.status(statusCode).json({
        "message":err.message||"Internal server error",
        "success":false
    })
}

export default errorHandler