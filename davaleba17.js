const express = require('express');
const apiRouter = require('./api/api');
const authMiddleware = require('./middleware/authMiddleware');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Lec17 API is running' });
});

app.use(authMiddleware);
app.use('/api', apiRouter);

app.listen(PORT, () => {
  console.log(`server running on http://localhost:${PORT}`);
});