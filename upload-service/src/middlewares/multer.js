import multer from 'multer';
// const upload=multer(
//         {
//             storage:multer.memoryStorage(),
//             limits:{
//                 files:1,
//                 fileSize:1024*1024*10
//             }
//         }
// ).single('file')

// export {upload}
const upload=multer({
    limits:{fileSize:1024*1024*10}
})

export const singleFileUpload=upload.single('file')