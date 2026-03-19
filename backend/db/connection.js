const mongoose = require("mongoose");
const {MONGODB_URL} = require("../config/config");

const connecttoDB = async () => {
    try {
        await mongoose.connect(MONGODB_URL);
        console.log("Connected to MongoDB");
    } catch (error) {
        console.log(error);
    }
};
module.exports = connecttoDB;