const {v4:uuidv4}=require('uuid');
const User=require('../models/users')
const{setUser}=require('../services/auth');
async function handleUserSignup(req,res){
    const{name,email,password}=req.body;
    const user=await User.create({
        name,
        email,
        password,
    });
    res.json(user);
    return res.redirect("/");
}

async function handleUserLogin(req,res){
    const{email,password}=req.body;
    const user=await User.findOne({
        email,
        password
    });
    if(!user) return res.render('login',{error:'invalid credentials'});
    const token=setUser(user);
    res.cookie('uid',token);
    return res.redirect("/");
}

module.exports={
    handleUserSignup,
    handleUserLogin
}