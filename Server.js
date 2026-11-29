import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/MongoDB.js';
import connectCloudinary from './config/cloudiNary.js';
import adminRouter from './routes/AdminRoute.js';
import doctorRouter from './routes/DoctorRoute.js';
import userRouter from './routes/UserRoute.js';

//app config
const app = express();
const PORT = process.env.PORT || 5000
connectDB()
connectCloudinary()

// middlewares
app.use(express.json())
app.use(cors())


//endpoints
app.use('/api/admin', adminRouter)
app.use('/api/doctor', doctorRouter)
app.use('/api/user', userRouter)
// localhost:5000/api/admin/add-doctor

app.get('/', (req, res) => {
    res.send('API IS WORKING')
})

app.listen(PORT, () => {
    console.log(`Server is running on port no ${PORT}`)
})