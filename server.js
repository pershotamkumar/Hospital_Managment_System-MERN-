import app from "./app.js";
import cloudinary from "cloudinary";
import dotenv from "dotenv";

dotenv.config({ path: "./config/config.env" });

// Cloudinary Config
cloudinary.v2.config({
  cloud_name: process.env.Cloudinary_Cloud_Name,
  api_key: process.env.Cloudinary_Api_Key,
  api_secret: process.env.Cloudinary_Api_Secret
});

const PORT = process.env.PORT

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
