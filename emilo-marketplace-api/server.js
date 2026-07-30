import 'dotenv/config';
import app from './app.js';
import connectDB from './src/config/db.js';

// Connect to Database
connectDB();

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
