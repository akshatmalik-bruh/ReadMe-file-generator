const octokit = require("./octokitInstance");

/**
 * Validates the repository and returns its name, description, and default branch.
 */
const getRepoBasicInfo = async (owner, repo) => {
    try {
        const repoData = await octokit.rest.repos.get({
            owner,
            repo,
        });
        
        return {
            name: repoData.data.name,
            description: repoData.data.description,
            default_branch: repoData.data.default_branch
        };
    } catch (error) {
        console.error(`Error fetching info for ${owner}/${repo}:`, error.message);
        throw new Error("Repository not found or is strictly private.");
    }
};

module.exports = { getRepoBasicInfo };
