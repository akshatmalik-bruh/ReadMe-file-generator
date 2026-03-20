const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
    username : {
        type : String,
        required : true
    },
    email : {
        type : String,
        required : true,
        unique : true,
        lowercase: true
    },
    password : {
        type : String,
        required : true
    },
    
});

const User = mongoose.model("User", userSchema);
const readmeSchema = new mongoose.Schema({
  userId : {
    type : mongoose.Schema.Types.ObjectId,
    ref : "user"
  },
  githubUrl : {
    type : String,
    required : true
  },
  deployedUrl : {
    type : String,
    
  },
  projectDescription : {
    type : String,
    required : true
  },
  imageUrl : {
    type : String,
   
  },
  readme : {
    type : String,
    required : true
  }
}, { timestamps: true })
const Readme = mongoose.model("Readme", readmeSchema);
module.exports = {User, Readme};