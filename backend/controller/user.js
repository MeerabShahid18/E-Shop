const express = require("express");
const User = require("../model/user");
const router = express.Router();
const cloudinary = require("cloudinary");
const ErrorHandler=require("../utils/ErrorHandler")
const path = require("path");
const {upload}=require("../multer");

router.post("/create-user", upload.single("file"),async(req, res, next)=>{
   try{
     const { name, email, password } = req.body;
    const userEmail = await User.findOne({ email });

    if (userEmail) {
      return next(new ErrorHandler("User already exists", 400));
    }

    const myCloud = await cloudinary.v2.uploader.upload(req.file.path, {
      folder: "avatars",
    });

    const user = {
      name: name,
      email: email,
      password: password,
      avatar: {
        public_id: myCloud.public_id,
        url: myCloud.secure_url,
      },
    };

   }catch{
    next(error);
   }
});

module.exports=router;