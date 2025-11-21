import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("✔ Mongoose connected");
    } catch (err) {
        console.log("DB Error:", err);
    }
};