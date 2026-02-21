const Listing = require("../models/listing.js");

module.exports.index = async (req,res)=>{
   const listings= await Listing.find({});
   res.render("listings/index.ejs",{listings})
};

module.exports.newForm = (req,res)=>{
    res.render("./listings/new.ejs");
};

module.exports.showListing = async(req,res)=>{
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
};

module.exports.createListing = async(req,res,next)=>{
    let url = req.file.path;
    let filename = req.file.filename;
    const newlisting = new Listing(req.body.listing);
    newlisting.owner=req.user._id;
    newlisting.image = {url,filename};
    await newlisting.save();
    console.log(newlisting);
    req.flash("success","New Listing Created!");
    res.redirect("/listings"); 
    
};

module.exports.editForm = async(req,res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    if(!listing){
        req.flash("error","The listing you are trying to access does not exist!");
        return res.redirect("/listings");
   }
    res.render("./listings/edit.ejs",{listing});
};

module.exports.updateListing = async (req,res)=>{
    let {id} = req.params;
    const listing = await Listing.findByIdAndUpdate(id,{...req.body.listing});

    if(typeof req.file !== "undefined"){
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image ={url,filename};
    await listing.save();
    }

    req.flash("success","Listing updated!");
    res.redirect(`/listings/${id}`);
};

module.exports.destroyLisitng = async(req,res)=>{
    let {id} = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success","Listing deleted!");
    res.redirect("/listings");
};