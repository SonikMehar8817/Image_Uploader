

import express from "express";
import mongoose from "mongoose";
import multer from "multer";
import path from "path";

const app = express();

import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: "djtds3g2r",
  api_key: "878528299172465",
  api_secret: "jOJUeUac_ZbtcAKxI_7kyx5KGPw", // Click 'View API Keys' above to copy your API secret
});

// app.use(express.urlencoded({ extended: true }));

mongoose
  .connect(
    "mongodb+srv://sonikmehar:vDMhWTvCjXdbLtnB@cluster0.0x8ix43.mongodb.net/",
    { dbName: "Image_Uploader" }
  )
  .then(() => console.log("MongoDb Connected"))
  .catch((err) => console.log(err));

app.get("/", (req, res) => {
  res.render("index.ejs", { url: null });
});

const storage = multer.diskStorage({
  // destination: "./public/uploads",
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + path.extname(file.originalname)
    cb(null, file.fieldname + "-" + uniqueSuffix);
  },
});

const upload = multer({ storage: storage });

const imageShema = new mongoose.Schema({
  filename:String,
  public_id:String,
  imgUrl:String
})

const File = mongoose.model('cloudinary',imageShema)

app.post("/upload", upload.single("file"), async (req, res) => {
  const file = req.file.path;
  const cloudinaryRes = await cloudinary.uploader.upload(file,{
    folder:'Nodejs_Cource'
  })

  //save to database
  const db = await File.create({
    filename:file.originalname,
    public_id:cloudinaryRes.public_id,
    imgUrl:cloudinaryRes.secure_url
  })

  res.render('index.ejs',{url:cloudinaryRes.secure_url})
  // res.json({ message: "file Uploaded" ,cloudinaryRes});
});

const port = 3000;

app.listen(port, () => console.log(`server is running on ${port}`));
