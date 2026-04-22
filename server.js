1. package.json
Run npm install after creating this file to grab the dependencies.

JSON


{
  "name": "simple-tracker",
  "version": "1.0.0",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "dotenv": "^16.4.5",
    "ejs": "^3.1.10",
    "express": "^4.19.2",
    "mongoose": "^8.3.2"
  }
}

2. server.js

JavaScript