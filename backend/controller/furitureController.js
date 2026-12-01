import Student from "../model/Student.js";
//get aa students
export const getStudents=async(requestAnimationFrame,res)=>{
    const students=await Student.find();
    res.json(students);
}

//add student
export const addStudents=async(req,res)=>{
    const students=await Student.insertOne(req.body);
    res.status(201).json(students);
}

//get one student
export const getStudentById=async(req,res)=>{
    const student=await Student.findById(req.params.id);
    if(!student){
        return res.status(404).json({
            "message":"student not found"
        })
    }
    res.status(200).json(student);
}

//update student
export const updateStudent=async(req,res)=>{
    const student=await Student.findByIdAndUpdate(
        req.params.id,req.body
    )
    if(!student){
        return res.status(404).json({
            "message":"student not found"
        })
    }
    res.status(201).json(student);
}

//delete student
export const deleteStudent=async(req,res)=>{
    const student=await Student.findByIdAndDelete(
        req.params.findById
    )
    if(!student){
        return res.status(404).json({
            "message":"student not found"
        })
    }
    res.status(200).json({
        "message":"deleted successfully"
    })
}
