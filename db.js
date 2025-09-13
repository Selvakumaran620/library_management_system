const mongoose = require("mongoose");

async function connectDB() {
    const connection = await mongoose.connect("mongodb+srv://vishwa:iI9H5bYbOstgywzc@cluster0.gcjvedb.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
    console.log("Database connected successful");
}
module.exports = connectDB;
