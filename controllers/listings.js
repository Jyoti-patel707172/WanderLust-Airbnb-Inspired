const Listing=require("../models/listing.js");

module.exports.index=async(req,res)=>{
  const allListing= await Listing.find({});
  res.render("listings/index",{allListing});
};

module.exports.renderNewForm=(req,res)=>{
   res.render("listings/new.ejs");
};

module.exports.showListing=async(req,res)=>{
  let {id}=req.params;
 let listing =await Listing.findById(id)
 .populate({
  path:"reviews",
  populate:{
    path:"author",
  },
})
  .populate("owner");
 if(!listing){
     req.flash("error","Listing you requested for does not exist!");
     return res.redirect("/listings");
 }
 res.render("listings/show",{listing});
};


module.exports.createListing=async (req ,res,next)=>{
  //let{title,descripaion,image,price,country,location}=req.body;
  let url=req.file.path;
  let filename=req.file.filename;
  
  // console.log(url, ".." ,filename);
 const newListing=new Listing(req.body.listing);
    newListing.owner=req.user._id;
    newListing.image={url,filename};
   await newListing.save();
   console.log("req.user = ", req.user); 

   req.flash("success","New Listing Created!");
    res.redirect("/listings");
   
};

module.exports.renderEditForm=async(req,res)=>{
   let {id}=req.params;
   let listing =await Listing.findById(id);
   if(!listing){
     req.flash("error","Listing you requested for does not exist!");
     return res.redirect("/listings");
 }
 let originalImageUrl=listing.image.url;
 originalImageUrl=originalImageUrl.replace("/upload","/upload/h_300,w_250");
   res.render("listings/edit",{listing,originalImageUrl});
};

module.exports.updateListing=async(req, res)=>{

  let{id}=req.params;
  let listing=await Listing.findByIdAndUpdate(id, { ...req.body.listing});

  if(typeof req.file !=="undefined"){
      let url=req.file.path;
  let filename=req.file.filenam ;
  listing.image={url,filename};
  await listing.save();
  }
 
     req.flash("success","Listing Updated!");
  res.redirect(`/listings/${id}`);  
};

module.exports.DeleteListings=async (req,res)=>{
  let {id}=req.params;
  let deleteListing =await Listing.findByIdAndDelete(id);
  console.log(deleteListing);
   req.flash("success","New Listing Deleted");
  res.redirect("/listings");
};