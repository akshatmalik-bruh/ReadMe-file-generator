const { getRepoDetails } = require("../gitdata/setup");
const { generateReadme } = require("../aiservice/ai");
const { Readme } = require("../db/Schema");
const { setData, getData } = require("../redis/redis.services");

const details = async (githubUrl, deployedUrl, projectDescription, imageUrl, userId) => {
    try {
        let readme = await getData(githubUrl);

        if (!readme) {
            const globalExisting = await Readme.findOne({ githubUrl });
            if (globalExisting) {
                readme = globalExisting.readme;
                await setData(githubUrl, readme);
            }
        }

       
        if (readme) {
            const userHistory = await Readme.findOne({ userId, githubUrl });
            if (!userHistory) {
                await Readme.create({
                    userId,
                    githubUrl,
                    deployedUrl,
                    projectDescription,
                    imageUrl,
                    readme
                });
            }
            return readme;
        }

        const repoDetails = await getRepoDetails(githubUrl);
        readme = await generateReadme(repoDetails, deployedUrl, projectDescription, imageUrl);
        await setData(githubUrl, readme);
        await Readme.create({
            userId,
            githubUrl,
            deployedUrl,
            projectDescription,
            imageUrl,
            readme
        });

        return readme;
    } catch (error) {
        console.error("Error generating/fetching readme details:", error);
        throw error;
    }
};

module.exports = { details };