// connectDB.js
import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("MongoDB Connected:", conn.connection.host);
    } catch (error) {
        console.error("MongoDB Error:", error.message);
        process.exit(1);
    }
};




//vihanganipun31_db_user
//SFZfYpvIXJ6tDrfY

//Vihanga
//KWVNW2003v

//UserInfo - vihanganipun31_db_user
//         - sczwSM7EUs24nYnG