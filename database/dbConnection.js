import mongoose from "mongoose";

const dbConnection = async () => {


    try {
      await mongoose.connect(process.env.MONGO_URI, {
          dbName: "Hospital_Management_Project"
    }
      ).then(()=>{
        console.log("Database connected successfully");
      }).catch((error) => {
        console.error("Database connection failed:", error);
      });
    }catch (error) {
        console.error("Error connecting to the database:", error);
    }

}

export default dbConnection;