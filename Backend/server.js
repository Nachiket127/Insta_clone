require('dotenv').config();

const app = require('./src/app');
const dns = require('dns');
const connectToDB = require("./src/config/database")

dns.setServers(["8.8.8.8", "1.1.1.1"]);

connectToDB();

app.listen(3000, () => {
  console.log('Server is running on port 3000');
})

