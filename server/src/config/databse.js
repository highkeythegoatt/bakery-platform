import mongoose from "mongoose"
import dns from "node:dns";
import config from "./config.js"
dns.setServers(["8.8.8.8", "1.1.1.1"]);
async function connectDB() {
    try {
        await mongoose.connect(config.MONGO_URI);
        console.log("Connected to DB");

    } catch (err) {
        console.error("MongoDB connection failed:", err.message);

        process.exit(1);
    }

};

export default connectDB;