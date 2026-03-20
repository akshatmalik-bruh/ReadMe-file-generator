const { getAllReadmes, getAReadme } = require("../services/data.services");

const getAllReadmesController = async (req, res) => {
    try {
        const { id: userId } = req.user;
        const readmes = await getAllReadmes(userId);
        return res.status(200).json({ success: true, readmes });
    } catch (error) {
        console.error("getAllReadmes error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch your READMEs. Please try again."
        });
    }
};

const getAReadmeController = async (req, res) => {
    try {
        const { id: userId } = req.user;
        const { readmeId } = req.params;
        const readme = await getAReadme(userId, readmeId);
        return res.status(200).json({ success: true, readme });
    } catch (error) {
        console.error("getAReadme error:", error.message);

        if (error.message === "Readme not found") {
            return res.status(404).json({
                success: false,
                message: "README not found."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to fetch this README. Please try again."
        });
    }
};

module.exports = { getAllReadmesController, getAReadmeController };