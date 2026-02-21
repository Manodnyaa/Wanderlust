
const User = require("../models/user");

module.exports.rendersignupForm = (req,res)=>{
    res.render("user/signup.ejs");
}
module.exports.signup = async(req,res)=>{
        try{
    let {username,email,password}=req.body;
    const newUser = new User({email,username});
    const ru = await User.register(newUser,password);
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

}

module.exports.renderloginForm = (req,res)=>{
    res.render("user/login.ejs");
}

module.exports.login = async (req,res) =>{
    req.flash("success","Welcome back to Wanderlust!");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
}

module.exports.logout=(req,res,next)=>{
    req.logout((err)=>{
        if(err){
            next(err);
        }
        req.flash("success","you are logged out!");
        res.redirect("/listings");
    });
}