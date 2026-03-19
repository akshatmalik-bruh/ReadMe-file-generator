const octokit = require("./octokitInstance");

/**
 * Iterates through known dependency/manifest files anywhere in the repo tree, dynamically fetches them, and extracts the text.
 */
const getRepoDependencies = async (owner, repo, structure) => {
    const knownDependencyFiles = [
        'package.json',       // Node.js
        'requirements.txt',   // Python
        'Pipfile',            // Python environment
        'pyproject.toml',     // Python modern package
        'pom.xml',            // Java Maven
        'build.gradle',       // Java Gradle
        'go.mod',             // Go
        'Gemfile',            // Ruby
        'composer.json',      // PHP
        'Cargo.toml'          // Rust
    ];

    // Find any file path in the entire tree that ENDS WITH one of our known dependency filenames
    // This allows finding nested 'server/package.json' or 'frontend/package.json'
    const foundFiles = structure.filter(path => {
        const fileName = path.split('/').pop(); // Get just the file name itself
        return knownDependencyFiles.includes(fileName);
    });

    let dependencies = {}; 

    for (const file of foundFiles) {
        try {
            const fileData = await octokit.rest.repos.getContent({
                owner,
                repo,
                path: file
            });

            const decodedContent = Buffer.from(fileData.data.content, 'base64').toString('utf8');
            const fileNameOnly = file.split('/').pop();
            
            // For package.json, parse it so we only keep exactly what the AI needs
            if (fileNameOnly === 'package.json') {
                const parsed = JSON.parse(decodedContent);
                // We use the full path as the key so we distinguish between frontend/package.json and server/package.json
                dependencies[file] = {
                    dependencies: parsed.dependencies || {},
                    devDependencies: parsed.devDependencies || {},
                    scripts: parsed.scripts || {} 
                };
            } else {
                // Otherwise, raw string is perfect.
                dependencies[file] = decodedContent;
            }
        } catch (error) {
            if (error.status !== 404) {
               console.error(`Error fetching ${file}:`, error.message);
            }
        }
    }

    return dependencies;
};

module.exports = { getRepoDependencies };
