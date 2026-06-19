const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

dotenv.config();
connectDB();

const app = express();

app.use(express.json());
app.use(logger);

app.use('/api/books', require('./routes/books'));

app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});