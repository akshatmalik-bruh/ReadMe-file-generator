const octokit = require("./octokitInstance");

const getRepoStructure = async (owner, repo, default_branch) => {
    try {
        const treeData = await octokit.rest.git.getTree({
            owner,
            repo,
            tree_sha: default_branch,
            recursive: "1",
        });

        const allPaths = treeData.data.tree.map(item => item.path);
        
        const ignoredNames = ['node_modules', '.git', 'dist', 'build', 'package-lock.json', 'yarn.lock', '.vscode', '.idea', 'venv', '__pycache__', 'env'];
        
        const structure = allPaths.filter(path => {
            const pathParts = path.split('/');
            return !pathParts.some(part => ignoredNames.includes(part));
        });

        return structure;
    } catch (error) {
        console.error(`Error fetching tree structure for ${owner}/${repo}:`, error.message);
        throw new Error("Could not fetch repository structure.");
    }
};

module.exports = { getRepoStructure };
