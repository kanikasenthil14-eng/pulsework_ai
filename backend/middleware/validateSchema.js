function validateSchema(req,res,next){
    const {name,email,department,age}=req.body;
    if(typeof name !=="string"||typeof email !=="string"||
    typeof department !=="string"||typeof age !="number" ){
        return res.json({
            message:"invalid input"
        })
    }
    if(!name.trim==""||email.trimEnd==""||department.trim==""||age<18||age>50){
        return res.json({
            message:"invalid input"
        })
    }
    next();
}