const { getRepoDetails } = require("../gitdata/setup");
const { generateReadme } = require("../aiservice/ai");

const details = async (githubUrl, deployedUrl, projectDescription,imageUrl) => {
    try {
        const repoDetails = await getRepoDetails(githubUrl);
        
        const readme = await generateReadme(repoDetails, deployedUrl, projectDescription,imageUrl);
        
        return readme;
    } catch (error) {
        console.error("Error fetching repo details:", error);
        throw error;
    }
}

module.exports = { details };