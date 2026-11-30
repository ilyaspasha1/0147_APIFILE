require('dotenv').config();
const path = require('path');
const express = require('express');
const multer = require('multer');
const connectDatabase = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/', (req, res) => {
  res.status(200).json({
    message: '0147_APIFILE API is running',
    endpoints: {
      auth: ['/api/register', '/api/login'],
      penulis: '/api/penulis',
      genre: '/api/genre',
      komik: '/api/komik'
    }
  });
});

app.use('/api', require('./routes/api'));

app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        message: 'Ukuran file terlalu besar. Maksimal 2MB.'
      });
    }
    return res.status(400).json({ message: err.message });
  }

  if (err && err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Format JSON tidak valid.' });
  }

  if (err) {
    return res.status(400).json({ message: err.message });
  }

  return next();
});

async function startServer() {
  await connectDatabase();
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

if (require.main === module) {
  startServer();
}

module.exports = { app, startServer };
