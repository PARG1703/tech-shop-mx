const express = require('express');
const mysql = require('mysql2');
require('dotenv').config();
const bcrypt = require('bcrypt');
const session = require('express-session');
const nodemailer = require('nodemailer');
const path = require('path');
const multer = require('multer');
const fs = require('fs');
const dns = require('dns');
const cors = require('cors');

// Forzar IPv4 para evitar problemas de red en la nube
dns.setDefaultResultOrder('ipv4first');

const app = express();
const saltRounds = 10;

// Configuración de CORS para permitir peticiones de React
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Configuración de Multer (aunque usemos Mock, lo dejamos para futuras pruebas)
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const dir = './uploads';
        if (!fs.existsSync(dir)){ fs.mkdirSync(dir); }
        cb(null, dir);
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});
const upload = multer({ storage: storage });

// --- INTENTO DE CONEXIÓN A BD (Tolerante a fallos) ---
const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD, 
    database: process.env.DB_DATABASE,
    port: process.env.DB_PORT,
    ssl: {
        minVersion: 'TLSv1.2',
        rejectUnauthorized: false
    },
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

db.getConnection((err, connection) => {
    if (err) {
        console.error('⚠️ Advertencia: BD no conectada. Usando Mocks.', err.message);
    } else {
        console.log('✅ Conectado a la base de datos en la nube.');
        connection.release();
    }
});

// --- CONFIGURACIÓN DE SESIÓN (En memoria para evitar bloqueos) ---
// NOTA: Usamos el store en memoria por defecto porque la BD está fallando.
// En producción real, se usaría express-mysql-session.
app.use(session({
    key: 'session_cookie_name',
    secret: 'mi_secreto_tecnologico_super_seguro',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 24 * 7 }
}));

// --- CONFIGURACIÓN DE NODEMAILER ---
const transporter = nodemailer.createTransport({
    pool: true,
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
        user: 'pabloaldo1703@gmail.com',
        pass: process.env.GMAIL_PASS
    },
    tls: { rejectUnauthorized: false }
});

// ==========================================
// RUTAS DE LA API (MOCKS PARA PRODUCCIÓN)
// ==========================================

app.post('/api/login', (req, res) => {
    const { identificador, password } = req.body;
    if (identificador === 'admin@techshop.com' && password === 'admin123') {
        req.session.userId = 1;
        req.session.username = 'AdminTest';
        res.json({ success: true, message: 'Autenticación exitosa', user: 'AdminTest' });
    } else {
        res.status(401).json({ success: false, message: 'Credenciales incorrectas' });
    }
});

app.post('/api/registro', (req, res) => {
    res.json({ success: true, message: 'Usuario registrado correctamente' });
});

app.get('/api/perfil', (req, res) => {
    res.json({
        nombre_completo: 'Pablo Ramirez',
        username: 'Pablo123',
        contacto: 'Pablo123@prueba.com',
        pais: 'Mexico',
        ciudad: 'CDMX',
        calle: 'Av. Siempre Viva',
        numero_ext: '742',
        colonia: 'Centro',
        codigo_postal: '06000'
    });
});

app.get('/api/carrito', (req, res) => {
    res.json([
        { id: 1, nombre: 'Samsung Galaxy A56', precio: 3499, cantidad: 1 },
        { id: 3, nombre: 'MacBook Pro 13" M2', precio: 19999, cantidad: 1 }
    ]);
});

app.get('/api/productos', (req, res) => {
    res.json([
        { id: 1, categoria: 'celulares', nombre: 'Samsung Galaxy A56', estado: 'excelente', precio: 3499 },
        { id: 2, categoria: 'celulares', nombre: 'iPhone 14', estado: 'bueno', precio: 12999 },
        { id: 3, categoria: 'laptops', nombre: 'MacBook Pro 13" M2', estado: 'bueno', precio: 19999 },
        { id: 4, categoria: 'audifonos', nombre: 'AirPods Pro 2', estado: 'excelente', precio: 4799 },
        { id: 5, categoria: 'tablets', nombre: 'iPad Air 5ta Gen', estado: 'excelente', precio: 12999 },
        { id: 6, categoria: 'laptops', nombre: 'Lenovo ThinkPad T14', estado: 'excelente', precio: 14999 }
    ]);
});

app.post('/api/solicitar-reparacion', (req, res) => {
    const orderId = Math.floor(1000 + Math.random() * 9000); 
    res.json({ success: true, message: 'Solicitud enviada', id: orderId });
});

app.get('/api/admin/reparaciones', (req, res) => {
    res.json([
        { id: 1, nombre_completo: 'Pablo Ramirez', tipo_dispositivo: 'Celular', descripcion_falla: 'Pantalla rota', estado: 'Pendiente', tipo_pedido: 'Reparación' },
        { id: 2, nombre_completo: 'Brandon Herrera', tipo_dispositivo: 'Laptop', descripcion_falla: 'No enciende', estado: 'En Proceso', tipo_pedido: 'Mantenimiento' }
    ]);
});

// ==========================================
// SERVIR EL FRONTEND DE REACT
// ==========================================

app.use(express.static(path.join(__dirname, 'client/dist')));

// Ruta comodín compatible con Express 5 para React Router
app.get('/*splat', (req, res) => {
    res.sendFile(path.join(__dirname, 'client/dist', 'index.html'));
});

// ==========================================
// INICIALIZACIÓN DEL SERVIDOR
// ==========================================
// Escuchar en 0.0.0.0 es OBLIGATORIO para que Render detecte el puerto
const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Servidor listo en el puerto ${PORT}`);
});