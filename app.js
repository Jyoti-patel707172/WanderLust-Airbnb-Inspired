if(process.env.NODE_ENV !="production"){
require('dotenv').config();
}

 

const express=require("express");
const app=express();
const mongoose=require("mongoose");
const path=require("path");
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate");
const ExpressError=require("./utils/ExpressError.js");
const session=require("express-session");
const MongoStore = require('connect-mongo');
const flash =require("connect-flash");
const passport=require("passport");
const LocalStrategy=require("passport-local");
const User=require("./models/user.js");


const listingRouter=require("./routes/listing.js");
const reviewRouter=require("./routes/review.js");
const userRouter=require("./routes/user.js");

  

// const MONGO_URL="mongodb:// 127.0.0.1:27017/wanderlust";
const dbUrl=process.env.ATLASDB_URL;
 
// Connect to MongoDB
main().then(()=>{
  console.log("connection  to DB");
}).catch((err)=>{
  console.log(err);
});

async function main() {
  await mongoose.connect(dbUrl);
}

// App setup
app.set("view engine","ejs");
app.set("views",path.join(__dirname, "views"));
app.use(express.urlencoded({extended:true})); 
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate );
app.use(express.static(path.join(__dirname, "/public")));



const store=MongoStore.create({
  mongoUrl:dbUrl,
  crypto:{
    secret:process.env.SECRET,
  },
  touchAfter:24 * 3600,
});


store.on("error",(err) =>{
  console.log("ERROR in MANGO SESSSION STORE",err);
});
// Use session middleware BEFORE flash and passport.session
const sessionOptions={ 
  store,
  secret:process.env.SECRET,
  resave:false,
  saveUninitialized:true,
  cookie:{
    expires:Date.now() + 7 * 24 * 60 * 60 * 1000,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly:true,
  },
};

// app.get("/",(req,res)=>{
//   res.send("hi,i am root");
// });

// const import { createStore, applyMiddleware, compose } from "redux";
// import thunk from "redux-thunk";
// import rootReducer from "./reducers";

// const initialState = {};

// const middleware = [thunk];

// const store = createStore(
//   rootReducer,
//   initialState,
//   compose(
//     applyMiddleware(...middleware),
//     window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
//   )
// );



// Flash and passport setup
app.use(session(sessionOptions)); 
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));



// PASSPORT CONFIG
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// flash messages to all views
app.use((req, res, next) => {
  res.locals.currUser = req.user;   // har view me available
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});



// Routes
app.use("/listings",listingRouter);
app.use("/listings/:id/reviews",reviewRouter);
app.use("/",userRouter);


// 404 handler
app.all("/*splat",(req,res,next)=>{
  next(new ExpressError(404,"Page Not Found"));
});


// Error handler
app.use((err,req,res,next)=>{
    let {statusCode=500,message="Something went wrong!"}=err;
   // res.status(statusCode).send(message);
   res.status(statusCode).render("Error.ejs",{message});
});


// Server start
app.listen(3000, () =>{
  console.log("server is listening to port 3000");
}) ;
  




// app.get("/tes  tListing",async (req,res)=>{
//    let samplelisting=new Listing({
//     title:"My new vailla",
//     description:"By the beach",
//     price:1200,
//     Location:"Varanasi,up",
//     country:"India",
//    });
//    await samplelisting.save();
//    console.log("sample was saved");
//    res.send("successful testing");
// });








