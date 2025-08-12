import { v2 as cloudinary } from 'cloudinary';
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import helmet from "helmet";
import mongoose from "mongoose";
import media from './routes/upload.js';
import * as fs from 'fs'
import * as path from 'path'
dotenv.config();


//app initialize
const app = express();
//database connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("Database connected"))
  .catch((err) => {
    console.log(err);
    process.exit(1);
  });

  
cloudinary.config({
    cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
    api_key:process.env.CLOUDINARY_API_KEY,
    api_secret:process.env.CLOUDINARY_API_SECRET
})
//middlewares
// app.use(cors());
app.use(
  cors({
    origin: ["http://localhost:3000"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials:true
  })
);
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use('/api/media',media)

export const dirName=path.join(import.meta.dirname);
//start the server
const startServer=async()=>{ 
    try { 
        
        // fs.writeFileSync(path.join(import.meta.dirname,'gemini2.png'),`data:image/png,base64,${f.toString('base64')}`);
      
        app.listen(process.env.PORT, () => console.log("Server running on port ",process.env.PORT));
        
    } catch (error) {
        console.log('error starting server',error);
        process.exit(1);
    }
}

startServer();
