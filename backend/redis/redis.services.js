
const redis = require("./setup");
const setData = async (githubUrl , readme) => {
    try {
        if(!githubUrl || !readme){
            return;
        }
        await redis.set(githubUrl, readme, { ex: 86400 });
    } catch (error) {
        console.error("Redis setData error:", error);
    }
}

const getData = async (githubUrl) => {
    try {
        if(!githubUrl){
            throw new Error("Invalid githubUrl");
        }
        const data = await redis.get(githubUrl);
        return data;
    } catch (error) {
        console.error("Redis getData error:", error);
    }
}

module.exports = {setData , getData};