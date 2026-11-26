require('dotenv').config();
const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    // 🔑 CLAVE: Envolver el usuario en comillas dobles
    user: `"${process.env.DB_USER}"`, 
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    ssl: {
        minVersion: 'TLSv1.2',
        rejectUnauthorized: true
    }
});

connection.connect((err) => {
    if (err) {
        console.error('❌ ERROR DE CONEXIÓN:', err.code, err.message);
    } else {
        console.log('✅ ¡CONECTADO EXITOSAMENTE A TIDB CLOUD!');
    }
    process.exit();
});