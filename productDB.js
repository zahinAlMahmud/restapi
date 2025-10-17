require("dotenv").config();
const connectDB = require("./db/connect");
const Product = require("./models/products");

const ProductJson = require("./product.json");
const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    await Product.deleteMany();
    console.log("Connected to MongoDB");
    await Product.create(ProductJson);
    console.log(ProductJson.length);
    console.log("success");
  } catch (error) {
    console.log(error);
  }
};

start();
