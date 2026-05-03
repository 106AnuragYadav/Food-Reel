import dotenv from 'dotenv';
dotenv.config(); 
import connectDB from './src/DB/db.js';
import app from './src/app.js';

const PORT = process.env.PORT || 3000;

// Connect database
connectDB();


// Start server
app.listen(PORT, () => {
  console.log(`The server is running on PORT ${PORT}`);
});
