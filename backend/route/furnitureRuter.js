
import express from "express"
import { 
    getStudents,
    addStudents,
    getStudentById,
    updateStudent,
    deleteStudent }
    from "../controller/furitureController.js"
import validateSchema from "../middleware/validateSchema.js"
import upload from "../middleware/upload.js";
    const router=express.Router();
    router.get("/",getStudents);
    router.post("/",upload.single("image"),validateSchema,addStudents)
   // router.post("/",addStudents);
    router.get("/:id",getStudentById);
    //router.put("/:id",updateStudent);
    router.put("/:id",validateSchema,updateStudent);
    router.delete("/:id",deleteStudent);

    export default router;