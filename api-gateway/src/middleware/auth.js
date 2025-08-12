import {OAuth2Client} from 'google-auth-library'
const client=new OAuth2Client(process.env.AUTH_GOOGLE_ID)
import jwt from 'jsonwebtoken'
// export default async function authMiddleware(req,res,next){
//     const authHeader=req.headers['authorization'];
//     const token=authHeader.trim().split(' ')[1];
//     // console.log('token',token)
//     if(!token){
//         return res.status(401).json({success:false,message:"token not found"});
//     }
//     try {
//         const ticket=await client.verifyIdToken({idToken:token,audience:process.env.AUTH_GOOGLE_ID});
//         const  payload=ticket.getPayload();
//         //add user info to req.user object
//         req.user={
//             userId:payload['sub'],
//             email:payload['email'],
//             name:payload['name']
//         }
//         //pass user id to headers for downstream services
//         req.headers['x-user-id']=payload['sub'];
//         req.headers['x-user-email']=payload['email'];
//         req.headers['x-user-name']=payload['name'];
//         //pass the request to the next middleware
//         next()
//     } catch (error) {
//         console.log('token verification failed',error);
//          return res.status(401).json({success:false,message:"invalid token"});
//     }
// }

export default async function authMiddleware(req,res,next){
     const authHeader=req.headers['authorization'];
    const token=authHeader.trim().split(' ')[1];
    // console.log('token',token)
    if(!token){
        return res.status(401).json({success:false,message:"token not found"});
    }
    try{
        const decodedToken=await jwt.verify(token,process.env.AUTH_SECRET);
        // console.log('decodedToken',decodedToken);
        req.headers['x-user-id']=decodedToken.userId
        next()
    }catch(e){
         console.log('token verification failed',e);
         return res.status(401).json({success:false,message:"invalid token"});
    }
}