import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors '
import userRoute from './routes/userRoutes'

const app= express()
app.use(cors())

app.use(express.json())
mongoose.connect(process.env.mongo_url)
app.use('./users', userRoute)
app.listen(3000, ()=> console.log ('site voando '))