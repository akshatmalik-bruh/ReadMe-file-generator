const { getRepoBasicInfo } = require("./utils/repoInfo");
const { getRepoStructure } = require("./utils/repoStructure");
const { getRepoDependencies } = require("./utils/repoDependencies");
const { parseGithubUrl } = require("./utils/parseUrl");

const getRepoDetails = async (githubUrl) => {
    try {
        const { owner, repo } = parseGithubUrl(githubUrl);
        
        const basicInfo = await getRepoBasicInfo(owner, repo);

        const structure = await getRepoStructure(owner, repo, basicInfo.default_branch);

        const dependencies = await getRepoDependencies(owner, repo, structure);

        return {
            name: basicInfo.name,
            description: basicInfo.description,
            structure,
            dependencies
        };
    } catch (error) {
        console.error(`Failed to collect data for URL ${githubUrl}:`, error.message);
        throw error;
    }
};

module.exports = { getRepoDetails };
