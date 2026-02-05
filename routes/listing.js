const express = require("express");
const router = express.Router();

const wrapAsync = require("../utils/wrapAsync.js");
const Listing=require("../models/listing.js");
const {isLoggedIn,isOwner,validateListing} = require("../middleware.js");


//index route
router.get("/",async (req,res)=>{
   const listings= await Listing.find({});
   res.render("listings/index.ejs",{listings})
});

//New Route
router.get("/new",isLoggedIn,(req,res)=>{
    res.render("./listings/new.ejs");
});

//Show Route
router.get("/:id",wrapAsync(async(req,res)=>{
   let {id}=req.params;
   const l= await Listing.findById(id)
   .populate({
    path:"reviews",
    populate:{
        path:"author",
    },
})
   .populate("owner");
   if(!l){
        req.flash("error","The listing you are trying to access does not exist!");
        return res.redirect("/listings");
   }
   res.render("listings/show.ejs",{l});
   console.log(l);
}));

//Create ROute
router.post("/",
    validateListing,isLoggedIn,
    wrapAsync(async(req,res,next)=>{
    const newlisting = new Listing(req.body.listing);
    newlisting.owner=req.user._id;
    await newlisting.save();
    req.flash("success","New Listing Created!");
    res.redirect("/listings"); 
    
}));

//Edit Route
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(async(req,res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    if(!listing){
        req.flash("error","The listing you are trying to access does not exist!");
        return res.redirect("/listings");
   }
    res.render("./listings/edit.ejs",{listing});
}));

//Update route
router.put("/:id",
    isLoggedIn,
    isOwner,
    validateListing,
    wrapAsync(async (req,res)=>{
    let {id} = req.params;
    let listing = await Listing.findByIdAndUpdate(id,{...req.body.listing});
    req.flash("success","Listing updated!");
    res.redirect(`/listings/${id}`);
}));

//Delete
router.delete("/:id/delete",isLoggedIn,isOwner,wrapAsync(async(req,res)=>{
    let {id} = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success","Listing deleted!");
    res.redirect("/listings");
}));

module.exports = router;