import path from 'path';
import multer from 'multer';
//disk storage = we can upload images to the disk storage of our server\
const storage = multer.memoryStorage();


const fileFilter = (req, file, cb) => {
    const allowed=['.jpeg', '.jpg', '.png', '.gif', '.pdf'];
    if (allowed.includes(path.extname(file.originalname).toLowerCase())) {
        cb(null, true);
    }else{
        cb(new Error("Invalid file type"),false);
    }
};

const upload = multer(
    {   
        storage: storage,
        fileFilter: fileFilter,
        limits: {fileSize: 5 * 1024 * 1024} //5MB limit
    });

export default upload;