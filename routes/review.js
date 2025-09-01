const express=require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync=require("../utils/wrapAsync.js");
const ExpressError=require("../utils/ExpressError.js");
const Review =require("../models/review.js");
const Listing=require("../models/listing.js");
const {validateReview,isLoggedIn,inReviewAuthor}=require("../middleware.js");
const reviewController=require("../controllers/reviews.js");


//reviews
//post reviews Route
router.post("/", isLoggedIn,
  validateReview, wrapAsync(reviewController.createReview));

//Delete reviews Route
router.delete("/:reviewId",isLoggedIn,inReviewAuthor,wrapAsync(reviewController.destroyReview ));

module.exports=router;

 