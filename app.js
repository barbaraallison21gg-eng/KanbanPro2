const express = require('express');
const app = express();
const sequelize = require('./database');
const authRoutes = require('./routes/authRoutes');
const apiRoutes = require('./routes/api'); // Esta línea es clave

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api', apiRoutes); // Esto activa /api/tableros

const PORT = 3000;
sequelize.sync().then(() => {
    app.listen(PORT, () => {
        console.log(`🚀 Servidor listo en http://localhost:${PORT}`);
    });
}).catch(err => console.log('Error de DB:', err));