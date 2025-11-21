import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/mongoose.js";
import productRoutes from "./routes/products.js";

dotenv.config();

const app = express();
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");

// connect mongoose
connectDB();

// routes
app.use("/", productRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
