require('dotenv').config()
const express = require('express');
const connectDB = require('./mongoDB/DBconnections')


const cors = require('cors');

const server = express();
server.use(express.json());
server.use(cors());

connectDB()
const port = process.env.PORT || 3002


server.use('/api/auth', require('./routes/authRoutes'));
server.use('/api/tasks', require('./routes/taskRoutes'));

server.listen(process.env.PORT, () => console.log('Server running'));
