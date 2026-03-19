const { Octokit } = require("octokit");
const { GITHUB_TOKEN } = require("../../config/config");

// Initialize and export Octokit instance
const octokit = new Octokit({
    auth: GITHUB_TOKEN
});

module.exports = octokit;
