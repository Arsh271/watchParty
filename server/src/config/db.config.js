import mongoose from "mongoose";
import config from "./config.js";

const connectDB = async () => {

    try{
        await mongoose.connect(config.MONGO_URI)
    }
    catch(err){
        console.error("Error connecting to MongoDB:", err.message);
        throw err;
    }
}

export default connectDB;
