const octokit = require("./octokitInstance");

/**
 * Recursively fetches the file tree of the repository and filters out unnecessary noise.
 */
const getRepoStructure = async (owner, repo, default_branch) => {
    try {
        const treeData = await octokit.rest.git.getTree({
            owner,
            repo,
            tree_sha: default_branch,
            recursive: "1",
        });

        const allPaths = treeData.data.tree.map(item => item.path);
        
        // Use an array of EXACT folder/file names to ignore, so we don't accidentally ignore valid paths
        const ignoredNames = ['node_modules', '.git', 'dist', 'build', 'package-lock.json', 'yarn.lock', '.vscode', '.idea', 'venv', '__pycache__', 'env'];
        
        const structure = allPaths.filter(path => {
            // Split the path by '/' to check each directory/file name individually
            const pathParts = path.split('/');
            // Keep the path ONLY IF none of its parts are exactly in the ignoredNames array
            return !pathParts.some(part => ignoredNames.includes(part));
        });

        return structure;
    } catch (error) {
        console.error(`Error fetching tree structure for ${owner}/${repo}:`, error.message);
        throw new Error("Could not fetch repository structure.");
    }
};

module.exports = { getRepoStructure };
