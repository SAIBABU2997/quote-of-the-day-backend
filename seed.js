require("dotenv").config();
const mongoose = require("mongoose");
const Quote = require("./models/Quote");

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    await Quote.deleteMany(); // Clear existing quotes

    await Quote.insertMany([
      { text: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" },
      { text: "Don't let yesterday take up too much of today.", author: "Will Rogers" },
      { text: "It's not whether you get knocked down, it's whether you get up.", author: "Vince Lombardi" }
    ]);

    console.log("✅ Quotes seeded!");
    process.exit();
  })
  .catch(err => console.error("❌ MongoDB connection failed:", err));
