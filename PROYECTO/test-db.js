require('dotenv').config();
const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'gateway01.us-east-1.prod.aws.tidbcloud.com',
    port: 4000,
    // El usuario debe llevar el prefijo, SIN comillas dobles adicionales
    user: '2uzkjmKoDUVEYc.root', 
    password: process.env.DB_PASSWORD, // Usa la contraseña actual de tu .env
    database: 'tech_shop_db',
    ssl: {
        minVersion: 'TLSv1.2',
        rejectUnauthorized: false
        // Sin 'ca': mysql2 usa los certificados del sistema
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