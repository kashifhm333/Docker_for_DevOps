const express = require('express');
const app = express();
const PORT = 5000;

app.get('/', (req, res) => {
    res.send('<h1>Docker Practice Success!</h1><p>The container is running perfectly.</p>');
});

app.listen(PORT, () => {
    console.log(`App is humming along on http://localhost:5000`);
});