import express from 'express'
import mongoose from './config/index.js'
import cors from 'cors'
import userRouter from './routes/userRoute.js'
import productRouter from './routes/productRoute.js'


const app = express()

const PORT= process.env.PORT || 8000


const db = mongoose.connection;
db.on("error", console.error.bind(console, "connection error:"));
db.once("open", function () {
    console.log("db connected!")
    
});




app.use(cors())
app.use(express.json())


app.get('/',(req,res)=>{

    res.send("server is working")
    

})

/// api endpoints

app.use('/user', userRouter)
app.use('/api/product', productRouter)




app.listen(PORT,()=>{
    console.log(`port running on ${PORT}`)
}) 