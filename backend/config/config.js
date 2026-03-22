const config = require("dotenv").config();
const PORT = process.env.PORT || 3000;
const MONGODB_URL = process.env.MONGODB_URL;
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const GROQ_API_KEY = process.env.GROQ_API_KEY;
const JWT_SECRET = process.env.JWT_SECRET;
const FRONTEND_URL = process.env.FRONTEND_URL;

module.exports = {
    PORT,
    MONGODB_URL,
    GITHUB_TOKEN,
    JWT_SECRET ,    
    GROQ_API_KEY,
    FRONTEND_URL
};
