const express = require("express");
const router = express.Router();
const user = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const {savedRedirectUrl} = require("../middleware.js");
const UserController = require("../controllers/user.js");

//signup
router.route("/signup")
.get(UserController.rendersignupForm)
.post(wrapAsync(UserController.signup));

//login
router.route("/login")
.get(UserController.renderloginForm)
.post(savedRedirectUrl,
    passport.authenticate("local",{
        failureRedirect:"/user/login",
        failureFlash:true}),UserController.login);

router.get("/logout",UserController.logout);

module.exports = router;