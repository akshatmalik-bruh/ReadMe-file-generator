const { z } = require("zod");
const { loginService, registerService } = require("../services/auth.services");

const loginController = async (req, res) => {
    try {
        const email = req.body.email?.toLowerCase();
        const { password } = req.body;

        const validation = z.object({
            email: z.string().email({ message: "Invalid email address." }),
            password: z.string().min(6, { message: "Password must be at least 6 characters." })
        }).safeParse({ email, password });

        if (!validation.success) {
            return res.status(400).json({
                success: false,
                message: validation.error.errors[0].message
            });
        }

        const token = await loginService(email, password);
        return res.status(200).json({ success: true, token });

    } catch (error) {
        console.error("loginController error:", error.message);

        // Known user-facing errors from the service
        if (error.message === "User not found" || error.message === "Invalid password") {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Login failed. Please try again."
        });
    }
};

const registerController = async (req, res) => {
    try {
        const email = req.body.email?.toLowerCase();
        const { username, password } = req.body;

        const validation = z.object({
            username: z.string().min(3, { message: "Username must be at least 3 characters." }),
            email: z.string().email({ message: "Invalid email address." }),
            password: z.string().min(6, { message: "Password must be at least 6 characters." })
        }).safeParse({ username, email, password });

        if (!validation.success) {
            return res.status(400).json({
                success: false,
                message: validation.error.errors[0].message
            });
        }

        const token = await registerService(username, email, password);
        return res.status(201).json({ success: true, token });

    } catch (error) {
        console.error("registerController error:", error.message);

        if (error.message === "User already exists") {
            return res.status(409).json({
                success: false,
                message: "An account with this email already exists."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Registration failed. Please try again."
        });
    }
};

module.exports = { loginController, registerController };