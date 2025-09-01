const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const Listing=require("../models/listing.js");
const {isLoggedIn,inOwner,validateListing}=require("../middleware.js");
const listingController=require("../controllers/listings.js");
const multer  = require('multer');
const{storage} = require("../cloudConfig.js");
const upload = multer({storage});+

router
.route("/")
.get(wrapAsync(listingController.index))//Indax Route
.post(isLoggedIn,upload.single("listing[image]"),validateListing,wrapAsync(listingController.createListing));//Create Route 


 //new Route
router.get("/new", isLoggedIn,listingController.renderNewForm);


router
.route("/:id")
.get(wrapAsync(listingController.showListing))//show Route
.put(isLoggedIn, inOwner,upload.single("listing[image]"), validateListing,wrapAsync(listingController.updateListing))//Update Route
.delete( isLoggedIn,inOwner,wrapAsync(listingController.DeleteListings));//Delete Route


 

 
//Edit Route
router.get("/:id/edit",  isLoggedIn,inOwner,wrapAsync(listingController.renderEditForm));


module.exports=router;