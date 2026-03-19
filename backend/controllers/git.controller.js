const { details } = require("../services/git.services");
const {z} = require("zod");
const schema = z.object({
    githubUrl: z.url(),
    deployedUrl: z.url().optional(),
    projectDescription: z.string(),
    imageUrl: z.url().optional()
});
const gitController = async (req, res) => {
    try {
        const { githubUrl, deployedUrl, projectDescription , imageUrl } = req.body;
        const validation = schema.safeParse({githubUrl, deployedUrl, projectDescription, imageUrl});
        if(!validation.success){
            return res.status(400).json({
                success: false,
                message: validation.error.errors[0].message
            });
        }
        
        // Pass githubUrl, deployedUrl, and the custom project description to the service
        const generatedReadme = await details(githubUrl, deployedUrl, projectDescription, imageUrl);
        
        res.status(200).json({
            success: true,
            readme: generatedReadme
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

module.exports = { gitController };