const express = require('express');
const app = express();
const port = 3000;
console.log('Test déclenchement Jenkins - ' + new Date());

app.get('/', (req, res) => {
  res.send('Hello from Backend!');
});

app.listen(port, () => {
  console.log(`Backend running on port ${port}`);
});