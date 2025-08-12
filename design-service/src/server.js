import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import helmet from "helmet";
import express from "express";
import mongoose from "mongoose";
import designRoutes from './routes/design.js'
import Design from "./models/design.js";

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

//routes
app.use('/api/designs',designRoutes)

//start the server
const startServer=async()=>{
    try {
        app.listen(process.env.PORT, () => console.log("Server running on port ",process.env.PORT));
        
    } catch (error) {
        console.log('error starting server',error);
        process.exit(1);
    }
}

startServer();
