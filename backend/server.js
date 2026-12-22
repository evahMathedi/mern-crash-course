import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import productRoutes from "./routes/product.route.js";
import path from "path";

dotenv.config();

console.log("2. Setting up Express app...");
const app = express();
const PORT = process.env.PORT || 5000;

const __dirname = path.resolve();

app.use(express.json()); // allows us to accept JSON data in the req.body

app.use("/api/products", productRoutes);

//dist file in frontend folder is our static asset
console.log("4. Checking environment...");
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "/frontend/dist")));

  //if we get any HTTP request, we should be able to run our application
  app.get("/{*any}", (req, res) => {
    console.log("6. Serving index.html...");
    res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
  });
}

app.listen(PORT, () => {
  console.log("1. Connecting to DB...");
  connectDB();
  console.log(`Server started at http://localhost:${PORT}`);
});
