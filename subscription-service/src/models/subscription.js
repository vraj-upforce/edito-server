import mongoose from 'mongoose'
const subscriptionSchema=new mongoose.Schema({
        userId:{
            type:mongoose.Types.ObjectId,
            ref:"User"

        },
        isPremium:{
            type:Boolean,
            default:false
        },
        paymentId:String,
        premiumSince:Date,
        

},{timestamps:true})

subscriptionSchema.pre('save',function(next){
    this.updatedAt=Date.now();
    next()
})
const Subscription=mongoose.models.Subscription || mongoose.model('Subscription',subscriptionSchema);
export default Subscription;    