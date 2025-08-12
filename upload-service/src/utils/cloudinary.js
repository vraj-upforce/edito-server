import {v2 as cloudinary} from 'cloudinary'


const convertToBase64=(file)=>{
    return `data:${file.mimetype};baase64;${file.buffer.toString('base64')}`
}
const uploadMediaToCloudinary=(file)=>{
    return new Promise((resolve,reject)=>{
        const upload=cloudinary.uploader.upload_stream({resource_type:'auto',folder:'edito'},(err,res)=>{
            if(err){
                reject(err)
            }else{
                resolve(res)
            }
        })
        // upload.end(`data:${file.mimitype};base61;${file.buffer.toString('base64')}`)
        upload.end(file.buffer)
    
    })

    
    
}
export {uploadMediaToCloudinary,convertToBase64}