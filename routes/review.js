const express = require("express");
const router = express.Router({mergeParams:true});
const wrapAsync = require("../utils/wrapAsync.js");
const Review = require("../models/review.js");
const Listing=require("../models/listing.js");
const {validateReview,isLoggedIn,isAuthor} = require("../middleware.js");
const ReviewController = require("../controllers/review.js");

router.post("/",validateReview, isLoggedIn,wrapAsync(ReviewController.createReview));
router.delete("/:reviewId",isAuthor,isLoggedIn,wrapAsync(ReviewController.deleteReview));

module.exports = router;