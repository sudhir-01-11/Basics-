
import express from 'express'

import {register,refresh,login} from '../controllers/user.controller.js'

const userRouter=express.Router();

userRouter.post('/register',register);

userRouter.post('/refresh',refresh);

userRouter.post('/login',login);

export default userRouter;






