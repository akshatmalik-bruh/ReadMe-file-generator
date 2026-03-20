const { Readme } = require("../db/Schema");

async function getAllReadmes(userId){
    try {
        
        const readmes = await Readme.find({ userId }).sort({ createdAt: -1 });
        return readmes;
    } catch (error) {
        throw error;
    }
}
async function getAReadme(userId , readmeId){
    try {
        const readme = await Readme.findOne({userId , _id: readmeId});
        if(!readme){
            throw new Error("Readme not found");
        }
        return readme;
    } catch (error) {
        throw error;
    }
}

module.exports = {
    getAllReadmes,
    getAReadme
}