const app = require("./app");
const {PORT} = require("./config/config");
const connecttoDB = require("./db/connection");
connecttoDB();
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
