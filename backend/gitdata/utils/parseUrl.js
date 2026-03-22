const parseGithubUrl = (url) => {
    try {
        const parsedUrl = new URL(url);
        
        if (parsedUrl.hostname !== "github.com") {
            throw new Error("Invalid URL: Not a github.com domain");
        }

        const pathParts = parsedUrl.pathname.split('/').filter(part => part.trim() !== '');

        if (pathParts.length < 2) {
            throw new Error("Invalid GitHub URL format. Missing owner or repo.");
        }

        const owner = pathParts[0];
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
