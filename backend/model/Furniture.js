import mongoose from "mongoose";

const studentSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    condition:{
        type:String,
        required:true,
        trim:true
    },
    material:{
        type:String,
        required:true,
        trim:true
    },
    price:{
        type:Number,
        trim:true,
        required:true
    },
    imagePublicId:{
        type:String,
        default:""
    },
    imageUrl:{
        type:String,
        default:""
    }
})
const Student=mongoose.model("Student",studentSchema);


export default Student ;