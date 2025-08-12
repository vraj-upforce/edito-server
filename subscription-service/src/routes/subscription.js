import express from 'express'
import { getUserSubscription } from '../controllers/subscription.js';
import { authenticatedReq } from '../middlewares/auth.js';

import {capturePayment, createOrder} from '../controllers/payment.js'

const app=express.Router();
app.get('/',authenticatedReq,getUserSubscription)
app.post('/create-order',authenticatedReq,createOrder)
app.post('/capture-order',authenticatedReq,capturePayment)
// app.post('/create-order',getAccessToken)
export default app;
