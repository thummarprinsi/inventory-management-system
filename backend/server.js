import express from "express";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import router from "./routes/ProductRoutes.js";
import cors from "cors";




dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
    res.send("Hello World!");
});

connectDB();

app.use("/api/product", router);

app.listen(port, () => console.log(`Server running on port ${port}`));
