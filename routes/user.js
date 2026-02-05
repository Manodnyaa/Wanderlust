const express = require("express");
const router = express.Router();
const user = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const {savedRedirectUrl} = require("../middleware.js");
//signup
router.get("/signup",(req,res)=>{
    res.render("user/signup.ejs");
});

router.post("/signup",
    wrapAsync(async(req,res)=>{
        try{
    let {username,email,password}=req.body;
    const newUser = new user({email,username});
    const ru = await user.register(newUser,password);
    req.login(ru,(err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","Welcome to Wanderlust!");
        res.redirect("/listings");
    });
    console.log(ru);
        }catch(err){
            req.flash("error","Username already exists!");
            res.redirect("/user/signup");
        }

}));

//login
router.get("/login",(req,res)=>{
    res.render("user/login.ejs");
});

router.post("/login",
    savedRedirectUrl,
    passport.authenticate("local",{
        failureRedirect:"/user/login",
        failureFlash:true}),
        async(req,res)=>{
        req.flash("success","Welcome to Wanderlust");
        let redirectUrl = (res.locals.redirectUrl) || "/listings"
        res.redirect(redirectUrl);
});

router.get("/logout",(req,res,next)=>{
    req.logout((err)=>{
        if(err){
            next(err);
        }
        req.flash("success","you are logged out!");
        res.redirect("/listings");
    });
});

module.exports = router;