const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing=require("../models/listing.js");
const {isLoggedIn,isOwner,validateListing} = require("../middleware.js");
const ListingController = require("../controllers/listing.js");
const multer = require("multer");
const {cloudinary,storage} = require("../cloudConfig.js");
const upload = multer({storage});


router.route("/")
.get(wrapAsync(ListingController.index))
.post(
    validateListing,
    isLoggedIn,
    upload.single('listing[image]'),
    wrapAsync(ListingController.createListing)
);
//New Route
router.get("/new",isLoggedIn,ListingController.newForm);
//Update
router.route("/:id")
.get(wrapAsync(ListingController.showListing))
.put(isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(ListingController.updateListing));

//Edit Route
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(ListingController.editForm));

//Delete
router.delete("/:id/delete",isLoggedIn,isOwner,wrapAsync(ListingController.destroyLisitng));

module.exports = router;