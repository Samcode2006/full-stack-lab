const express = require('express');
const logger = require('./middleware/logger4');

const userRoutes = require('./routes/userRoutes4');
const adminRoutes = require('./routes/adminRoutes4');

const app = express();
const PORT = 3000;

app.use(logger);

app.use('/users', userRoutes);
app.use('/admin', adminRoutes);

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});