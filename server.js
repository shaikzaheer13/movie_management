
// STEP 1: Import packages
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

// STEP 2: Configure dotenv
dotenv.config();

// STEP 3: Create Express application
const app = express();

// STEP 4: Middleware
app.use(cors());
app.use(express.json());

// STEP 5: Import Movie routes
const movieRoutes = require("./routes/movieRoutes");

// STEP 6: Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Atlas Connected Successfully");
    })
    .catch((err) => {
        console.log("Database Connection Error:", err);
    });

// STEP 7: Home route
app.get("/", (req, res) => {
    res.send("Movie Management API is Running");
});

// STEP 8: Use Movie routes
app.use("/api/movies", movieRoutes);

// STEP 9: Start the server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
