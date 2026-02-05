const express = require("express");
const router = express.Router({mergeParams:true});
const wrapAsync = require("../utils/wrapAsync.js");
const Review = require("../models/review.js");
const Listing=require("../models/listing.js");
const {validateReview,isLoggedIn,isAuthor} = require("../middleware.js");


//post route
router.post("/",validateReview, isLoggedIn,wrapAsync(async(req,res)=>{

   let listing = await Listing.findById(req.params.id);
   let newReview = new Review(req.body.review);
   let {id} = req.params;
   newReview.author=req.user._id;
   listing.reviews.push(newReview);

  await newReview.save();
  await listing.save();
    console.log(listing);
    req.flash("success","Review added!");
   res.redirect(`/listings/${id}`);
}));
//Delete Review Route
router.delete("/:reviewId",isAuthor,isLoggedIn,wrapAsync(async(req,res)=>{
    let{id,reviewId} = req.params;
    await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}});
    await Review.findByIdAndDelete(reviewId);
    req.flash("success","Review deleted!");
    res.redirect(`/listings/${id}`);
}));

module.exports = router;