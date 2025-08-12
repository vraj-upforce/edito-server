import mongoose from "mongoose";
const mediaSchema=new mongoose.Schema({
    userId:{type:mongoose.Types.ObjectId,ref:'User',required:true},
    name:{type:String,required:true}, 
    cloudinaryId:{type:String},
    url:{type:String},
    mimetype:{type:String},
    size:Number,
    width:Number,
    height:Number 
},{timestamps:true})
const Media =mongoose.models.media || mongoose.model('media',mediaSchema)
export default Media