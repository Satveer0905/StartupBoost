const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 5000;

// 1. Connect to Database
connectDB();

// 2. Start Listening
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});