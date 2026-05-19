import dotenv from 'dotenv';
dotenv.config();
import express, { Router} from 'express';
import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import bcrypt from 'bcrypt';

export const authRouter = Router();

const SECRET = process.env.SECRET as string;

import { prisma } from '../prismafile.js';

interface Authdata {
    username : string,
    email : string,
    password : string
}

authRouter.use(express.json())

authRouter.post('/signup', async (req: Request, res: Response) => {
    
    const { username, email, password } : Authdata = req.body;

    try {
        const ifexist = await prisma.user.findFirst({
            where : { username, email }}
        );

    if(ifexist) {
        return res.status(403).json({
            succeed : false,
            msg : "User already exists"
        });
    }

    const hashedpassword = await bcrypt.hash(password,8);

    const newuser = await prisma.user.create({
    data : {
        username : username,
        email : email,
        password : hashedpassword
    }
    });

    const jwt_token = jwt.sign({id : newuser.id}, SECRET , {expiresIn : "1h"});

    return res.status(200).json({
        succeed : true,
        token : jwt_token
    });
    }
    catch(err) {
        return res.status(500).json({
            msg : "Server error"
        });
    }
});

authRouter.post('/login',async (req : Request, res: Response) =>  {

    const { username, email, password } : Authdata = req.body;

    try{
        const ifexist = await prisma.user.findUnique(
           { where : {username, email}}
        );

        if(!ifexist) return res.status(403).json({
            succeed : false,
            msg : "Incorrect credentials"
        });

        const checkpassword = await bcrypt.compare(password, ifexist.password);

        if(!checkpassword) {
            return res.status(403).json({
                succeed : false,
                msg : "Incorrect credentials"
            });
        }

        const jwt_token = jwt.sign({id : ifexist.id}, SECRET, {expiresIn : "1h"});

        return res.status(200).json({
            succeed : true,
            token : jwt_token
        })
    }

    catch(err) {
        return res.status(500).json({
            msg : "server error"
        });
    }

})

