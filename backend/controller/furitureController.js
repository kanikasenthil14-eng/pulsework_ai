import Student from "../model/Furniture.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import bcrypt from "bcryptjs"


//get aa students
export const getStudents=async(req,res)=>{
    try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
//add student
export const addStudents = async (req, res) => {
  try {
    let imageUrl="";
    let imagePublicId;
    
    if(req.file){
      const result=await uploadToCloudinary(req.file.buffer);
      imageUrl=result.secure_url;
      imagePublicId=result.public_id;
    }// else{
    //   return res.status(400).json({
    //     message: "no file uploaded"
    //   });
    // }
    const student = await Student.create({
      name: req.body.name,
      condition: req.body.condition,
      material: req.body.material,
      price: req.body.price,
      imageUrl: imageUrl,
      imagePublicId: imagePublicId
    });
    if(!student){
      return res.status(400).json({
        message:"Failed to create student"
      });
    }else{
      return res.status(201).json({
        message:"Student created successfully",student});
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//get one student
export const getStudentById=async(req,res)=>{
    try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.status(200).json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

//update student
export const updateStudent=async(req,res)=>{
    try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({
        message: "not found"
      });
    }
  res.status(200).json(student);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

//delete student
export const deleteStudent=async(req,res)=>{
    try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "not found"
      });
    }

    res.status(200).json({
      message: "Deleted successfully"
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
