const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv').config();
const authRoutes = require('./routes/auth');
const ticketRoutes = require('./routes/tickets');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 5000;
const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/tickets', ticketRoutes);
app.get('/', (req,res) => {
    res.send("Working..");
})
connectDB();
app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
})
