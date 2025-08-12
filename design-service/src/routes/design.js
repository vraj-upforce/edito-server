import express from 'express'
const app=express.Router();
import {saveDesign,deleteDesign,getUserDesign,getUserDesignById} from '../controllers/designController.js';
import { authenticatedReq } from '../middlewares/auth.js';

app.use(authenticatedReq);

//routes
app.get('/',getUserDesign)
app.post('/',saveDesign)
app.get('/:id',getUserDesignById)
app.delete('/:id',authenticatedReq,deleteDesign)
export default app;