
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const sequelize = require('./config_db');
const { Student } = require('./models');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/students', async (req, res) => {
  const students = await Student.findAll();
  res.json(students);
});

const PORT = process.env.PORT || 5000;

sequelize.sync().then(() => {
  app.listen(PORT, () => console.log(`Backend running on ${PORT}`));
});
