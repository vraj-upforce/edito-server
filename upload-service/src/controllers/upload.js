import { uploadMediaToCloudinary } from "../utils/cloudinary.js";
import Media from "../models/media.js";

const uploadMedia=async(req,res,next)=>{
  
    try {
      
        if(!req.file){
            return res.status(404).json({success:false,message:"file not found"});
        }
        const {originalname,mimetype,size,width,height}=req.file
        const {userId}=req.user;
        const cloudinaryResult=await uploadMediaToCloudinary(req.file);
        const newlyCreatedMedia =new Media({
            userId:userId,
            name:originalname,
            cloudinaryId:cloudinaryResult.public_id,
            url:cloudinaryResult.secure_url,
            mimetype,
            size,
            width,
            height
        })
        await newlyCreatedMedia.save()
        res.status(200).json({success:true,data:newlyCreatedMedia,message:'Media uploaded successfully'})
    } catch (error) {
        console.log(error)
        res.status(500).json({success:false,message:error.message||'error creating media'})
    }
}
const getMedia=async(req,res,next)=>{
    try {
        const {userId}=req.user;
        const media=await Media.find({userId}).sort({createdAt:-1});
        return res.status(200).json({success:true,data:media})
    } catch (error) {
         console.log(error)
        res.status(500).json({success:false,message:error.message||'error creating media'})
    }
}

export {uploadMedia,getMedia}