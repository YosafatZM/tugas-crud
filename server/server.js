const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const app = express();
const PORT = 3000;
const usersRoutes = require('./routes/users.route.js');
const postsRoutes = require('./routes/posts.route.js');

app.use(cors());
app.use(express.json());

sequelize.sync()
    .then(() => {
        console.log("MySql DB Connected");
    })
    .catch(err => {
        console.error("Mysql DB Connect Failed :", err.message);
    });

app.use('/users', usersRoutes);
app.use('/posts', postsRoutes);

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});