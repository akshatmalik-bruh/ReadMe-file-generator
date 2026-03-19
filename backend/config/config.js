const config = require("dotenv").config();
const PORT = process.env.PORT || 3000;
const MONGODB_URL = process.env.MONGODB_URL;
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

module.exports = {
    PORT,
    MONGODB_URL,
    GITHUB_TOKEN
};
