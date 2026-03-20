const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { User } = require("../db/Schema");
const { JWT_SECRET } = require("../config/config");

const loginService = async (email, password) => {
    try {
        const user = await User.findOne({ email });
        if (!user) {
            throw new Error("User not found");
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new Error("Invalid password");
        }
        const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "1h" });
        return token;
    } catch (error) {
        throw error;
    }
}
const registerService = async (username, email, password) => {
    try {
        const user = await User.findOne({ email });
        if (user) {
            throw new Error("User already exists");
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ username, email, password: hashedPassword });
        await newUser.save();
        const token = jwt.sign({ id: newUser._id }, JWT_SECRET, { expiresIn: "1h" });
        return token;
    } catch (error) {
        throw error;
    }
};
module.exports = { loginService, registerService };
