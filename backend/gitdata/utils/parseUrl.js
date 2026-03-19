/**
 * Parses a GitHub URL to extract the owner and repository name.
 * Handles different URL formats (with or without .git, query params, hash fragments, etc.)
 */
const parseGithubUrl = (url) => {
    try {
        const parsedUrl = new URL(url);
        
        // Ensure it's actually a github url
        if (parsedUrl.hostname !== "github.com") {
            throw new Error("Invalid URL: Not a github.com domain");
        }

        // Split the path and filter out empty strings
        const pathParts = parsedUrl.pathname.split('/').filter(part => part.trim() !== '');

        if (pathParts.length < 2) {
            throw new Error("Invalid GitHub URL format. Missing owner or repo.");
        }

        const owner = pathParts[0];
        // Clean the repository name (in case they passed .git at the end)
        let repo = pathParts[1];
        if (repo.endsWith('.git')) {
            repo = repo.slice(0, -4);
        }

        return { owner, repo };
    } catch (error) {
        throw new Error(`Failed to parse URL: ${error.message}`);
    }
};

module.exports = { parseGithubUrl };
