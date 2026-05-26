import express from 'express';
import cors from 'cors';
import dotenv from "dotenv";
import { connectDB } from './config/db.js';
import productRoutes from './routes/product.route.js';
import authRoutes from "./routes/auth.routes.js";
import cartRoutes from "./routes/cart.routes.js";
import { createAdminIfMissing } from "./utils/createAdmin.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const CORS_ORIGIN = process.env.FRONTEND_URL || "*";

app.use(cors({ origin: CORS_ORIGIN }));
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);

// Start server only after DB connects
const startServer = async () => {
    try {
        await connectDB();
        console.log("Database connected successfully");

        // Ensure admin user exists if env vars provided
        await createAdminIfMissing();

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Failed to connect to database:", error);
        process.exit(1);
    }
};

startServer();


//mongodb+srv://vihanga:s5nufal2kaRyhk6j@cluster3.mongodb.net/boat_service_management