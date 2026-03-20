const { details } = require("../services/git.services");
const { z } = require("zod");

const schema = z.object({
    githubUrl: z.string().url().startsWith("https://github.com/", {
        message: "URL must be a valid GitHub repository link."
    }),
    deployedUrl: z.string().url().optional(),
    projectDescription: z.string().min(10, {
        message: "Project description must be at least 10 characters."
    }),
    imageUrl: z.string().url().optional()
});

const gitController = async (req, res) => {
    try {
        const { githubUrl, deployedUrl, projectDescription, imageUrl } = req.body;

        const validation = schema.safeParse({ githubUrl, deployedUrl, projectDescription, imageUrl });
        if (!validation.success) {
            const firstError = validation.error.errors?.[0]?.message || "Invalid input data provided.";
            return res.status(400).json({
                success: false,
                message: firstError
            });
        }

        const userId = req.user.id;
        const generatedReadme = await details(githubUrl, deployedUrl, projectDescription, imageUrl, userId);

        return res.status(200).json({
            success: true,
            readme: generatedReadme
        });

    } catch (error) {
        console.error("gitController error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to generate README. Please try again."
        });
    }
};

module.exports = { gitController };