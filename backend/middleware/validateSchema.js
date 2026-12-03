function validateSchema(req,res,next){
    const {name,condition,material,price}=req.body;
    const studentAge=Number(price);
    if(typeof name !=="string"||
        typeof condition !=="string"||
        typeof material !=="string"||
        price === undefined ||price==="" ){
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
    req.body.age=studentAge;
    next();
}

export default validateSchema;