import express from 'express'
import cookieParser from 'cookie-parser';
import authRoute from './routes/auth.route.js'
import foodRoute from './routes/food.route.js'
import profileRoute from './routes/profile.routes.js'
import cors from 'cors'

const app = express()
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true    
}))
app.use(express.json())
app.use(cookieParser());


app.use('/',authRoute)
app.use('/api/food',foodRoute)
app.use('/user/profile',profileRoute)

export default app;