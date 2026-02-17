
import express from 'express'
import cors from 'cors'
const app = express()
import authRouter from "./routes/auth.js"

app.use(cors())
app.use(express.json())
app.use('/api/auth' , authRouter)

app.listen(process.env.PORT , () => {
    console.log(`server is running on ${process.env.PORT} `);
    
})