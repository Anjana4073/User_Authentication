import express from 'express';
import session  from 'express-session';
import { fileURLToPath } from 'url';
import fs from 'fs';
import path from 'path';

 const app=express();
 app.use(express.json());//middleware for read data from the body
 app.use(session({
    secret:'mySecretKey',
    resave:false,
    saveUninitialized:false,
    cookie:{
        maxAge:60000
    }
 }));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "/frontend")));


 const user={
    username:"admin",
    password:"12345"
 };

 //login

 app.post('/login',(req,res)=>{
    const{username,password}=req.body;
    if(username===user.username && password===user.password){
        req.session.username=username;
        return res.json({
            message:"login successfully"
        })
    }
 });
 //authentication middleWare
const authenticateUser=(req,res,next)=>{
    if(req.session.username){
        next();
    }else{
        res.status(401).json({
            message:"Unauthorised.plese login"
        })
    }
}
//dashboard
 app.get('/dashboard',authenticateUser,(req,res)=>{
 res.json({
    username:req.session.username,
    message:`welcome ${username} ` 
 })
 });
//logout
 app.post('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({
                message: "Logout failed"
            });
        }

        res.clearCookie('connect.sid');
        res.json({
            message: "Logout successful"
        });
    });
});

app.listen(3000, () => {
    console.log("server running at http://localhost:3000");
});