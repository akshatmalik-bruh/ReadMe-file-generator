const { Octokit } = require("octokit");
const { GITHUB_TOKEN } = require("../../config/config");

const octokit = new Octokit({
    auth: GITHUB_TOKEN
});

module.exports = octokit;
