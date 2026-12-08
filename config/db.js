import mongoose from "mongoose";
import config from "./config/config.js"

const connection = async () => {
    try {
        await mongoose.connect(config.URI);
        console.log("Database connected");
    } catch (error) {
        console.log("Database connection failed:", error);
    }
};

export default connection;