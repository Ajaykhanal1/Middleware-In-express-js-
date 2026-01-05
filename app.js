const express = require('express');
const app = express();
const PORT = 3000;

// Middleware function
app.use((req, res, next) => {
    console.log(`${req.method} request to ${req.url}`);
    next(); // move to next middleware/route
});

app.get('/', (req, res) => {
    res.send('Hello, Express with Middleware!');
});

app.listen(PORT, () => console.log(`Server running on ${PORT}`));
