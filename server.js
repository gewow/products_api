// AI GENERATED
// Main server entry point
// This code is responsible for getting the server running

require('dotenv').config();  // Load environment variables first

const app = require('./src/app');
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
