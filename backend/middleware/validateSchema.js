function validateSchema(req,res,next){
    const {name,condition,material,price}=req.body;
    if(typeof name !=="string"||
        typeof condition !=="string"||
        typeof material !=="string"||
        typeof price !=="number" ){
            return res.status(400).json({
                message:"invalid input"
            })
    }
    if(name.trim()==""||
    condition.trim()==""||
    material.trim()==""||
    price<0){
        return res.status(400).json({
            message:"invalid input"
        })
    }
    next();
}

export default validateSchema;