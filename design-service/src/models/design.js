import mongoose from 'mongoose';
const designSchema=new mongoose.Schema({
    userId:{type:mongoose.Types.ObjectId,ref:'User'},
    name:{type:String,required:true},
    canvasData:{type:String},
    width:{type:Number},
    height:{type:Number},
    category:{type:String},
},{timestamps:true})
// designSchema.index({createdAt:1},{expireAfterSeconds:60*60*24*7})

const Design=mongoose.models.Design || mongoose.model('Design',designSchema)
export default Design;