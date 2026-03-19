const { getRepoBasicInfo } = require("./utils/repoInfo");
const { getRepoStructure } = require("./utils/repoStructure");
const { getRepoDependencies } = require("./utils/repoDependencies");
const { parseGithubUrl } = require("./utils/parseUrl");

/**
 * Orchestrates fetching basic info, structure, and dependencies from a Github URL.
 */
const getRepoDetails = async (githubUrl) => {
    try {
        // 1. Extract the owner and repo from the URL string
        const { owner, repo } = parseGithubUrl(githubUrl);
        
        // 2. Get Repo Name, Description, and Branch
        const basicInfo = await getRepoBasicInfo(owner, repo);

        // 3. Fetch the flat filtered file structure
        const structure = await getRepoStructure(owner, repo, basicInfo.default_branch);

        // 4. Find and extract the dependency values
        const dependencies = await getRepoDependencies(owner, repo, structure);

        // 5. Return the perfect Context Object for the LLM!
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
