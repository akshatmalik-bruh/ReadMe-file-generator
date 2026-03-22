const octokit = require("./octokitInstance");

const getRepoDependencies = async (owner, repo, structure) => {
    const knownDependencyFiles = [
        'package.json',
        'requirements.txt',
        'Pipfile',
        'pyproject.toml',
        'pom.xml',
        'build.gradle',
        'go.mod',
        'Gemfile',
        'composer.json',
        'Cargo.toml'
    ];

    const foundFiles = structure.filter(path => {
        const fileName = path.split('/').pop();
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
            
            if (fileNameOnly === 'package.json') {
                const parsed = JSON.parse(decodedContent);
                dependencies[file] = {
                    dependencies: parsed.dependencies || {},
                    devDependencies: parsed.devDependencies || {},
                    scripts: parsed.scripts || {} 
                };
            } else {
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
