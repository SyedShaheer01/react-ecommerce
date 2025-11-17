import express from 'express'
import { Signup ,Login} from '../controller/userControl.js'



const userRouter = express.Router()



userRouter.post('/signup', Signup)
userRouter.post('/login', Login)
// userRouter.post('/login')



export default userRouter
