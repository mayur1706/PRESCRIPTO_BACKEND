import express from 'express'
import { bookAppointment, getProfile, loginUser, registerUser, updateProfile, listAppointment, cancelAppointment, paymentRazorpay, verifyRazorpay } from '../controllers/UserController.js'
import authUser from '../middlewares/AuthUser.js';
import upload from '../middlewares/Multer.js';

const userRouter = express.Router();

userRouter.post('/register', registerUser)
userRouter.post('/login', loginUser);
userRouter.get('/get-profile', authUser, getProfile)
userRouter.post('/update-profile', upload.single('image'), authUser, updateProfile)
userRouter.post('/book-appointment', authUser, bookAppointment)
userRouter.get('/appointments', authUser, listAppointment)
userRouter.post('/cancel-appointment', authUser, cancelAppointment)
userRouter.post('/payment-razorpay',authUser,paymentRazorpay)
userRouter.post('/verifyRazorpay',authUser,verifyRazorpay)

export default userRouter





