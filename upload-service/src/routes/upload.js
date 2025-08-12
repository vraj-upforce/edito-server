import express from 'express';
import {uploadMedia,getMedia} from '../controllers/upload.js';
import { singleFileUpload } from '../middlewares/multer.js'
import { authenticatedReq } from '../middlewares/auth.js';
import multer from 'multer';
import { generateImageWithGemini } from '../controllers/ai-image.js';
const app=express.Router();

// app.post('/',authenticatedReq,(req,res,next)=>{
//     upload(req,res,function(err){
//         if(err instanceof multer.MulterError){
//             return res.status(500).json({success:false,message:err.message});
//         }else if(err){
//             return res.status(500).json({success:false,message:err.message});
//         }
        
//         if(!req.file){
//             return res.status(404).json({success:false,message:"file not found"});
//         }
//     })
//     console.log('upload',req.file)
//     next()
// },uploadMedia);

app.post('/',authenticatedReq,singleFileUpload,uploadMedia);
app.get('/',authenticatedReq,getMedia);
app.post('/ai',authenticatedReq,generateImageWithGemini)

export default app



