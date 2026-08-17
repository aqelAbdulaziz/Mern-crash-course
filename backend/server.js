import express from "express";
import dotenv from "dotenv";
import path from "path";
import {connectDB} from "./config/db.js";
import productRoutes from "./routes/product.routes.js";


dotenv.config();

const __dirname = path.resolve();
 
const app = express();
const PORT = process.env.PORT || 5000; 
const frontendDistPath = path.resolve(__dirname, "frontend", "dist");

app.use(express.json());// allows us to use json data in the request body

app.use("/api/products", productRoutes);

if (process.env.NODE_ENV === "production") {
    console.log(`Serving production frontend from ${frontendDistPath}`);
    app.use(express.static(frontendDistPath));

    const sendFrontend = (req, res) => {
        res.sendFile(path.join(frontendDistPath, "index.html"));
    };

    app.get("/", sendFrontend);
    app.get("/{*splat}", sendFrontend);
}

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Server is running at http://localhost:" + PORT);
    });
});
